import { describe, expect, it } from 'vitest';
import type { RecordedSession } from './index';

describe('types package', () => {
  it('supports RecordedSession shapes', () => {
    const session: RecordedSession = {
      id: '1',
      name: 'a',
      createdAt: new Date().toISOString(),
      events: []
    };
    expect(session.name).toBe('a');
  });
});
