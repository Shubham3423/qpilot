import type { ApplicationJourney, LocatorCandidate, RecordedEvent, RecordingSession, WorkflowStep } from '@qpilot/types';

export class RecorderDomainError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'RecorderDomainError';
  }
}

export class UnknownSessionError extends RecorderDomainError {
  constructor(sessionId: string) {
    super(`Unknown recording session: ${sessionId}`, 'UNKNOWN_SESSION');
  }
}

export class InvalidSessionStateError extends RecorderDomainError {
  constructor(message: string) {
    super(message, 'INVALID_SESSION_STATE');
  }
}

export interface RecordingSessionRepository {
  createSession(name: string): RecordingSession;
  getSession(sessionId: string): RecordingSession | undefined;
  getAllSessions(): RecordingSession[];
  saveSession(session: RecordingSession): RecordingSession;
}

export class InMemoryRecordingSessionRepository implements RecordingSessionRepository {
  private readonly sessions = new Map<string, RecordingSession>();

  createSession(name: string): RecordingSession {
    const session: RecordingSession = {
      id: `session-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name,
      createdAt: new Date().toISOString(),
      status: 'created',
      events: []
    };
    this.sessions.set(session.id, session);
    return session;
  }

  getSession(sessionId: string): RecordingSession | undefined {
    return this.sessions.get(sessionId);
  }

  getAllSessions(): RecordingSession[] {
    return Array.from(this.sessions.values());
  }

  saveSession(session: RecordingSession): RecordingSession {
    this.sessions.set(session.id, session);
    return session;
  }
}

export class RecordingService {
  constructor(private readonly repository: RecordingSessionRepository) {}

  createSession(name: string): RecordingSession {
    return this.repository.createSession(name);
  }

  startSession(sessionId: string): RecordingSession {
    const session = this.requireSession(sessionId);
    if (session.status === 'running') {
      throw new InvalidSessionStateError(`Session ${sessionId} is already running.`);
    }
    if (session.status === 'stopped') {
      throw new InvalidSessionStateError(`Session ${sessionId} has already stopped.`);
    }
    session.status = 'running';
    session.startedAt = new Date().toISOString();
    return this.repository.saveSession(session);
  }

  appendEvent(sessionId: string, event: RecordedEvent): RecordingSession {
    const session = this.requireSession(sessionId);
    if (session.status !== 'running') {
      throw new InvalidSessionStateError('Cannot append events before starting the session.');
    }

    const lastSequence = session.events.reduce((max, current) => Math.max(max, current.sequence), 0);
    const normalizedEvent = {
      ...event,
      sequence: event.sequence > 0 ? event.sequence : lastSequence + 1,
      sessionId
    };

    session.events.push(normalizedEvent);
    return this.repository.saveSession(session);
  }

  stopSession(sessionId: string): RecordingSession {
    const session = this.requireSession(sessionId);
    if (session.status === 'created') {
      throw new InvalidSessionStateError('Cannot stop a session before it is started.');
    }
    if (session.status === 'stopped') {
      throw new InvalidSessionStateError('Session is already stopped.');
    }
    session.status = 'stopped';
    session.stoppedAt = new Date().toISOString();
    return this.repository.saveSession(session);
  }

  getSession(sessionId: string): RecordingSession {
    return this.requireSession(sessionId);
  }

  getAllSessions(): RecordingSession[] {
    return Array.from(this.repository.getAllSessions?.() ?? []);
  }

  generateJourney(sessionId: string): ApplicationJourney {
    const session = this.requireSession(sessionId);
    if (session.status !== 'stopped') {
      throw new InvalidSessionStateError('Cannot build a journey from a session that is still running.');
    }

    const steps: WorkflowStep[] = session.events.map((event, index) => ({
      stepId: `${sessionId}-${index + 1}`,
      eventType: event.eventType,
      summary: this.describeEvent(event),
      pageUrl: event.pageContext.url,
      targetContext: 'targetContext' in event ? event.targetContext : undefined,
      locatorCandidates: event.locatorCandidates
    }));

    return {
      sessionId,
      steps,
      summary: `Captured ${steps.length} workflow steps from ${session.name}`
    };
  }

  private requireSession(sessionId: string): RecordingSession {
    const session = this.repository.getSession(sessionId);
    if (!session) {
      throw new UnknownSessionError(sessionId);
    }
    return session;
  }

  private describeEvent(event: RecordedEvent): string {
    switch (event.eventType) {
      case 'click':
        return `Clicked ${event.targetContext}`;
      case 'input':
        return event.isSensitive ? 'Entered sensitive input' : `Entered value into ${event.targetContext}`;
      case 'navigate':
        return `Navigated to ${event.destinationUrl}`;
      case 'select':
        return `Selected ${event.selectedValue ?? 'option'}`;
      default:
        return 'Recorded interaction';
    }
  }
}

export function redactSensitiveValue(value: string | undefined, isSensitive: boolean): string | undefined {
  if (!isSensitive) {
    return value;
  }
  return '[REDACTED]';
}

export function buildLocatorCandidates(target: { testId?: string; elementName?: string; elementRole?: string; visibleText?: string; inputType?: string }): LocatorCandidate[] {
  const candidates: LocatorCandidate[] = [];
  if (target.testId) {
    candidates.push({ strategy: 'data-testid', value: target.testId, confidence: 0.95 });
  }
  if (target.elementRole && target.elementName) {
    candidates.push({ strategy: 'role', value: `${target.elementRole} ${target.elementName}`.trim(), confidence: 0.9 });
  }
  if (target.elementName) {
    candidates.push({ strategy: 'name', value: target.elementName, confidence: 0.8 });
  }
  if (target.visibleText) {
    candidates.push({ strategy: 'text', value: target.visibleText, confidence: 0.7 });
  }
  if (target.inputType) {
    candidates.push({ strategy: 'css', value: `input[type="${target.inputType}"]`, confidence: 0.6 });
  }
  return candidates;
}
