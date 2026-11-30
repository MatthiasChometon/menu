import { describe, expect, it } from 'vitest';
import { isAssignment, isDecision, isString } from './leftovers.guards';

describe('leftovers guards', () => {
  it('reads a string', () => {
    expect(isString('monday:lunch')).toBe(true);
    expect(isString(3)).toBe(false);
  });

  it('reads only the two decisions', () => {
    expect(isDecision('used')).toBe(true);
    expect(isDecision('declined')).toBe(true);
    expect(isDecision('maybe')).toBe(false);
  });

  it('reads an assignment made of two valid pointers', () => {
    const origin = { day: 'monday', slot: 'lunch' };
    const target = { day: 'tuesday', slot: 'lunch' };

    expect(isAssignment({ origin, target })).toBe(true);
    expect(isAssignment({ origin, target: { day: 'someday', slot: 'lunch' } })).toBe(false);
    expect(isAssignment({ origin })).toBe(false);
    expect(isAssignment(null)).toBe(false);
  });
});
