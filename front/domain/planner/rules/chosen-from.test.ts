import { describe, expect, it } from 'vitest';
import { chosenFrom } from './chosen-from';

describe('chosenFrom', () => {
  it('reads the dishes of a stored week back by group, without duplicates', () => {
    const chosen = chosenFrom({
      weekOf: '2026-08-17',
      days: {
        monday: { lunch: 'a', dinner: 'b', breakfast: 'x' },
        tuesday: { lunch: 'a', dinner: 'c' },
      },
    });

    expect(chosen.main).toEqual(['a', 'b', 'c']);
    expect(chosen.breakfast).toEqual(['x']);
    expect(chosen.snack).toEqual([]);
  });
});
