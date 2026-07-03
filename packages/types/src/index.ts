export type EventType = 'click' | 'input' | 'navigate' | 'select';

export type SensitiveFieldKind = 'password' | 'secret' | 'token' | 'apiKey' | 'authorization';

export interface LocatorCandidate {
  strategy: 'data-testid' | 'role' | 'id' | 'label' | 'name' | 'text' | 'css';
  value: string;
  confidence: number;
}

export interface PageContext {
  url: string;
  title: string;
  pathname: string;
  referrer?: string;
}

export interface BaseRecordedEvent {
  id: string;
  sessionId: string;
  sequence: number;
  timestamp: string;
  eventType: EventType;
  pageContext: PageContext;
  locatorCandidates: LocatorCandidate[];
  visibleText?: string;
  elementRole?: string;
  elementName?: string;
  testId?: string;
  inputType?: string;
  valueHandling?: 'redacted' | 'empty' | 'captured';
  previousUrl?: string;
  destinationUrl?: string;
}

export interface ClickEvent extends BaseRecordedEvent {
  eventType: 'click';
  targetContext: string;
}

export interface InputEvent extends BaseRecordedEvent {
  eventType: 'input';
  targetContext: string;
  inputType?: string;
  isSensitive: boolean;
  sensitiveFieldKind?: SensitiveFieldKind;
  value?: string;
}

export interface NavigationEvent extends BaseRecordedEvent {
  eventType: 'navigate';
  previousUrl?: string;
  destinationUrl: string;
}

export interface SelectEvent extends BaseRecordedEvent {
  eventType: 'select';
  targetContext: string;
  selectedValue?: string;
}

export type RecordedEvent = ClickEvent | InputEvent | NavigationEvent | SelectEvent;

export interface RecordingSession {
  id: string;
  name: string;
  createdAt: string;
  startedAt?: string;
  stoppedAt?: string;
  status: 'created' | 'running' | 'stopped';
  events: RecordedEvent[];
}

export interface WorkflowStep {
  stepId: string;
  eventType: EventType;
  summary: string;
  pageUrl: string;
  targetContext?: string;
  locatorCandidates: LocatorCandidate[];
}

export interface ApplicationJourney {
  sessionId: string;
  steps: WorkflowStep[];
  summary: string;
}

export interface AutomationManifest {
  script: string;
  language: 'typescript' | 'javascript';
  generatedAt: string;
}

export interface HealthResponse {
  status: 'ok';
  version: string;
}
