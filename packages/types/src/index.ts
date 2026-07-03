export interface SessionEvent {
  type: string;
  payload: Record<string, unknown>;
  timestamp: string;
}

export interface RecordedSession {
  id: string;
  name: string;
  createdAt: string;
  events: SessionEvent[];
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
