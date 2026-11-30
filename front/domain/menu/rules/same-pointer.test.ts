import { describe, expect, it } from 'vitest';
import { samePointer } from './same-pointer';

describe('samePointer', () => {
  it('is true for the same day and slot', () => {
    expect(samePointer({ day: 'monday', slot: 'lunch' }, { day: 'monday', slot: 'lunch' })).toBe(
      true,
    );
  });

  it('is false when the day or the slot differs', () => {
    expect(samePointer({ day: 'monday', slot: 'lunch' }, { day: 'tuesday', slot: 'lunch' })).toBe(
      false,
    );
    expect(samePointer({ day: 'monday', slot: 'lunch' }, { day: 'monday', slot: 'dinner' })).toBe(
      false,
    );
  });
});
