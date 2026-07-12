type BackgroundMessage = { type: 'START_RECORDING' } | { type: 'STOP_RECORDING' };

chrome.runtime.onMessage.addListener(async (message: BackgroundMessage) => {
  if (message.type === 'START_RECORDING' || message.type === 'STOP_RECORDING') {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tabs[0]?.id) {
      await chrome.tabs.sendMessage(tabs[0].id, message);
    }
  }
});
