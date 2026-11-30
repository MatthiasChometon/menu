import { describe, expect, it } from 'vitest';
import { isOverrideKind } from './overrides.guards';

describe('isOverrideKind', () => {
  it('reads the two override kinds only', () => {
    expect(isOverrideKind('eatingOut')).toBe(true);
    expect(isOverrideKind('cheatMeal')).toBe(true);
    expect(isOverrideKind('skipped')).toBe(false);
    expect(isOverrideKind(undefined)).toBe(false);
  });
});
