import { describe, expect, it } from 'vitest';
import { isGlassCount, isReminderId } from './checklist';

describe('isReminderId', () => {
  it('accepts every known reminder', () => {
    expect(['creatine', 'water', 'vitaminD'].every(isReminderId)).toBe(true);
  });

  it('refuses anything else', () => {
    expect(isReminderId('magnesium')).toBe(false);
    expect(isReminderId(3)).toBe(false);
  });
});

describe('isGlassCount', () => {
  it('accepts whole counts from zero to the maximum', () => {
    expect([0, 4, 8].every(isGlassCount)).toBe(true);
  });

  it('refuses negatives, fractions, overflows and non-numbers', () => {
    expect([-1, 2.5, 9, '3', undefined].some(isGlassCount)).toBe(false);
  });
});
