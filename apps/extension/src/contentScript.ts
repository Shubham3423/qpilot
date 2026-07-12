import { buildLocatorCandidates, redactSensitiveValue } from './utils';

type RecorderMessage = { type: 'START_RECORDING' } | { type: 'STOP_RECORDING' };

document.addEventListener('click', (event) => {
  if (!(window as any).__QPILOT_RECORDING__) {
    return;
  }

  const target = event.target as HTMLElement | null;
  if (!target) {
    return;
  }

  const locatorCandidates = buildLocatorCandidates(target);
  const eventPayload = {
    id: `event-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sequence: (window as any).__QPILOT_SEQUENCE__ ?? 0 + 1,
    timestamp: new Date().toISOString(),
    eventType: 'click' as const,
    pageContext: {
      url: window.location.href,
      title: document.title,
      pathname: window.location.pathname,
      referrer: document.referrer
    },
    locatorCandidates,
    visibleText: target.innerText,
    elementRole: target.getAttribute('role') ?? undefined,
    elementName: target.getAttribute('aria-label') ?? target.getAttribute('name') ?? undefined,
    testId: target.getAttribute('data-testid') ?? undefined,
    targetContext: target.tagName.toLowerCase()
  };

  window.postMessage({ type: 'QPILOT_CAPTURE_EVENT', event: eventPayload }, '*');
});

document.addEventListener('input', (event) => {
  if (!(window as any).__QPILOT_RECORDING__) {
    return;
  }

  const target = event.target as HTMLInputElement | HTMLTextAreaElement | null;
  if (!target) {
    return;
  }

  const isSensitive = target.type === 'password' || target.autocomplete?.includes('current-password');
  const value = redactSensitiveValue(target.value, isSensitive);
  const locatorCandidates = buildLocatorCandidates(target);

  const eventPayload = {
    id: `event-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sequence: (window as any).__QPILOT_SEQUENCE__ ?? 0 + 1,
    timestamp: new Date().toISOString(),
    eventType: 'input' as const,
    pageContext: {
      url: window.location.href,
      title: document.title,
      pathname: window.location.pathname,
      referrer: document.referrer
    },
    locatorCandidates,
    visibleText: target.value ? undefined : undefined,
    elementRole: target.getAttribute('role') ?? undefined,
    elementName: target.getAttribute('aria-label') ?? target.name ?? undefined,
    testId: target.getAttribute('data-testid') ?? undefined,
    targetContext: target.tagName.toLowerCase(),
    isSensitive,
    sensitiveFieldKind: isSensitive ? 'password' : undefined,
    value: value,
    inputType: target.type || 'text'
  };

  window.postMessage({ type: 'QPILOT_CAPTURE_EVENT', event: eventPayload }, '*');
});

document.addEventListener('change', (event) => {
  if (!(window as any).__QPILOT_RECORDING__) {
    return;
  }

  const target = event.target as HTMLSelectElement | null;
  if (!target || target.tagName.toLowerCase() !== 'select') {
    return;
  }

  const locatorCandidates = buildLocatorCandidates(target);

  const eventPayload = {
    id: `event-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sequence: (window as any).__QPILOT_SEQUENCE__ ?? 0 + 1,
    timestamp: new Date().toISOString(),
    eventType: 'select' as const,
    pageContext: {
      url: window.location.href,
      title: document.title,
      pathname: window.location.pathname,
      referrer: document.referrer
    },
    locatorCandidates,
    visibleText: target.options[target.selectedIndex]?.text ?? undefined,
    elementRole: target.getAttribute('role') ?? undefined,
    elementName: target.getAttribute('aria-label') ?? target.name ?? undefined,
    testId: target.getAttribute('data-testid') ?? undefined,
    targetContext: target.tagName.toLowerCase(),
    selectedValue: target.value
  };

  window.postMessage({ type: 'QPILOT_CAPTURE_EVENT', event: eventPayload }, '*');
});

window.addEventListener('message', (messageEvent) => {
  if (messageEvent.data?.type === 'QPILOT_SET_RECORDING') {
    (window as any).__QPILOT_RECORDING__ = messageEvent.data.isRecording;
  }
});

type ContentMessage = { type: 'GET_STATE' } | { type: 'SET_RECORDING'; isRecording: boolean };

chrome.runtime.onMessage.addListener((message: ContentMessage) => {
  if (message.type === 'SET_RECORDING') {
    (window as any).__QPILOT_RECORDING__ = message.isRecording;
  }
});
