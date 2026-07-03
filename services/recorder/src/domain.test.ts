import { describe, expect, it } from 'vitest';
import { InMemoryRecordingSessionRepository, RecordingService, redactSensitiveValue } from './domain';

describe('RecordingService', () => {
  it('creates and starts a session', () => {
    const service = new RecordingService(new InMemoryRecordingSessionRepository());
    const session = service.createSession('checkout');
    const started = service.startSession(session.id);

    expect(started.status).toBe('running');
    expect(started.startedAt).toBeDefined();
  });

  it('appends events in order and preserves sequence', () => {
    const service = new RecordingService(new InMemoryRecordingSessionRepository());
    const session = service.createSession('order');
    service.startSession(session.id);

    const first = service.appendEvent(session.id, {
      id: 'e1',
      sessionId: session.id,
      sequence: 1,
      timestamp: new Date().toISOString(),
      eventType: 'navigate',
      pageContext: { url: 'https://example.com/login', title: 'Login', pathname: '/login' },
      locatorCandidates: [],
      destinationUrl: 'https://example.com/login'
    });

    const second = service.appendEvent(session.id, {
      id: 'e2',
      sessionId: session.id,
      sequence: 2,
      timestamp: new Date().toISOString(),
      eventType: 'click',
      pageContext: { url: 'https://example.com/login', title: 'Login', pathname: '/login' },
      locatorCandidates: [],
      targetContext: 'login button'
    });

    expect(first.events[0].sequence).toBe(1);
    expect(second.events[1].sequence).toBe(2);
  });

  it('stops a running session and builds a journey', () => {
    const service = new RecordingService(new InMemoryRecordingSessionRepository());
    const session = service.createSession('flow');
    service.startSession(session.id);
    service.appendEvent(session.id, {
      id: 'e1',
      sessionId: session.id,
      sequence: 1,
      timestamp: new Date().toISOString(),
      eventType: 'click',
      pageContext: { url: 'https://example.com/dashboard', title: 'Dashboard', pathname: '/dashboard' },
      locatorCandidates: [],
      targetContext: 'orders link'
    });
    const stopped = service.stopSession(session.id);
    const journey = service.generateJourney(session.id);

    expect(stopped.status).toBe('stopped');
    expect(journey.steps).toHaveLength(1);
    expect(journey.summary).toContain('1');
  });

  it('rejects invalid lifecycle operations', () => {
    const service = new RecordingService(new InMemoryRecordingSessionRepository());
    const session = service.createSession('bad');

    expect(() => service.appendEvent(session.id, {
      id: 'e1',
      sessionId: session.id,
      sequence: 1,
      timestamp: new Date().toISOString(),
      eventType: 'input',
      pageContext: { url: 'https://example.com', title: 'Home', pathname: '/' },
      locatorCandidates: [],
      targetContext: 'email',
      isSensitive: false,
      inputType: 'text'
    })).toThrow(/Cannot append events before starting the session/);

    expect(() => service.stopSession(session.id)).toThrow(/Cannot stop a session before it is started/);
    expect(() => service.stopSession('missing')).toThrow(/Unknown recording session/);
  });

  it('redacts sensitive input values', () => {
    expect(redactSensitiveValue('secret123', true)).toBe('[REDACTED]');
    expect(redactSensitiveValue('plain', false)).toBe('plain');
  });
});
