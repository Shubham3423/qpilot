export interface RecordingState {
  isRecording: boolean;
  sequence: number;
  events: unknown[];
}

export function getRecordingState(): Promise<RecordingState | null> {
  return new Promise((resolve) => {
    chrome.storage.local.get(['qpilotState'], (result: { qpilotState?: RecordingState }) => {
      resolve(result.qpilotState ?? null);
    });
  });
}

export function setRecordingState(state: RecordingState): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ qpilotState: state }, () => resolve());
  });
}

export function clearRecordingState(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove(['qpilotState'], () => resolve());
  });
}
