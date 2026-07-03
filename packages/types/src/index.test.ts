import { describe, expect, it } from 'vitest';
import type { RecordingSession } from './index';

describe('types package', () => {
  it('supports RecordingSession shapes', () => {
    const session: RecordingSession = {
      id: '1',
      name: 'a',
      createdAt: new Date().toISOString(),
      status: 'created',
      events: []
    };
    expect(session.name).toBe('a');
  });
});
