import { describe, expect, it } from 'vitest';
import { logger } from './logger';

describe('logger', () => {
  it('provides an instance with info function', () => {
    expect(typeof logger.info).toBe('function');
  });
});
