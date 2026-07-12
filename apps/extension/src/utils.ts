export function buildLocatorCandidates(element: Element) {
  const testId = element.getAttribute('data-testid') ?? undefined;
  const role = element.getAttribute('role') ?? undefined;
  const name = element.getAttribute('aria-label') ?? element.getAttribute('name') ?? undefined;
  const visibleText = element.textContent?.trim() || undefined;
  const id = element.id || undefined;
  const label = getAssociatedLabel(element);

  const candidates = [] as { strategy: string; value: string; confidence: number }[];

  if (testId) {
    candidates.push({ strategy: 'data-testid', value: testId, confidence: 0.95 });
  }
  if (role && name) {
    candidates.push({ strategy: 'role', value: `${role} ${name}`.trim(), confidence: 0.9 });
  }
  if (id) {
    candidates.push({ strategy: 'id', value: `#${id}`, confidence: 0.85 });
  }
  if (label) {
    candidates.push({ strategy: 'label', value: label, confidence: 0.8 });
  }
  if (name) {
    candidates.push({ strategy: 'name', value: name, confidence: 0.75 });
  }
  if (visibleText) {
    candidates.push({ strategy: 'text', value: visibleText, confidence: 0.7 });
  }
  candidates.push({ strategy: 'css', value: buildCssFallback(element), confidence: 0.4 });

  return candidates;
}

function getAssociatedLabel(element: Element): string | undefined {
  const id = element.getAttribute('id');
  if (!id) {
    return undefined;
  }
  const label = document.querySelector(`label[for="${id}"]`);
  return label?.textContent?.trim() || undefined;
}

function buildCssFallback(element: Element): string {
  if (element.id) {
    return `#${element.id}`;
  }
  if (element.className) {
    return `${element.tagName.toLowerCase()}.${element.className.toString().trim().replace(/\s+/g, '.')}`;
  }
  return element.tagName.toLowerCase();
}

export function redactSensitiveValue(value: string, isSensitive: boolean): string {
  if (!isSensitive) {
    return value;
  }

  return value.replace(/./g, '*');
}
