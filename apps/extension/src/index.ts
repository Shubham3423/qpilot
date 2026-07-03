export interface ExtensionState {
  isRecording: boolean;
  sessionId?: string;
}

const state: ExtensionState = {
  isRecording: false
};

export function initializeExtension(): ExtensionState {
  return state;
}

export function startRecording(sessionId: string): ExtensionState {
  state.isRecording = true;
  state.sessionId = sessionId;
  return state;
}

export function stopRecording(): ExtensionState {
  state.isRecording = false;
  return state;
}
