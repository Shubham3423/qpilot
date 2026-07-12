import { setRecordingState, getRecordingState, clearRecordingState } from './storage';

document.addEventListener('DOMContentLoaded', () => {
  const status = document.querySelector('#status') as HTMLElement;
  const startButton = document.querySelector('#start') as HTMLButtonElement;
  const stopButton = document.querySelector('#stop') as HTMLButtonElement;
  const exportButton = document.querySelector('#export') as HTMLButtonElement;

  const updateUi = async () => {
    const state = await getRecordingState();
    status.textContent = state?.isRecording ? 'Recording' : 'Stopped';
    startButton.disabled = state?.isRecording ?? false;
    stopButton.disabled = !(state?.isRecording ?? false);
  };

  startButton.addEventListener('click', async () => {
    await setRecordingState({ isRecording: true, sequence: 0, events: [] });
    await chrome.runtime.sendMessage({ type: 'START_RECORDING' });
    await updateUi();
  });

  stopButton.addEventListener('click', async () => {
    await chrome.runtime.sendMessage({ type: 'STOP_RECORDING' });
    await updateUi();
  });

  exportButton.addEventListener('click', async () => {
    const state = await getRecordingState();
    navigator.clipboard.writeText(JSON.stringify(state?.events ?? [], null, 2));
    alert('Copied recorded events to clipboard.');
  });

  updateUi();
});
