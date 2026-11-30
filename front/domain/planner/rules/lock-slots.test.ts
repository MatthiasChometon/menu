import { describe, expect, it } from 'vitest';
import { onlyLockedSlots, toggledSlots, withoutSlot } from './lock-slots';

describe('lock slots', () => {
  it('drops one slot and keeps the others', () => {
    expect(withoutSlot({ lunch: 'a', dinner: 'b' }, 'lunch')).toEqual({ dinner: 'b' });
  });

  it('keeps only the locked slots', () => {
    expect(onlyLockedSlots({ lunch: 'a', dinner: 'b' }, { dinner: true })).toEqual({ dinner: 'b' });
  });

  it('pins a free slot and frees a pinned one', () => {
    expect(toggledSlots({}, 'lunch', false)).toEqual({ lunch: true });
    expect(toggledSlots({ lunch: true, dinner: true }, 'lunch', true)).toEqual({ dinner: true });
  });
});
