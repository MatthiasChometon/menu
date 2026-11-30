import { describe, expect, it } from 'vitest';
import { errorOf, gapOf } from './day-score';

const day = (isImpossible: boolean): PlannedDay =>
  ({
    isImpossible,
    verdicts: [
      { macro: 'protein', gapPercent: -10, isWithinTolerance: false },
      { macro: 'fat', gapPercent: 8, isWithinTolerance: true },
    ],
  }) as PlannedDay;

describe('day score', () => {
  it('weighs protein double and discounts gaps inside tolerance', () => {
    expect(errorOf(day(false))).toBe(10 * 2 + 8 / 4);
  });

  it('adds a heavy penalty to a day that cannot be made', () => {
    expect(errorOf(day(true))).toBe(100 + 10 * 2 + 8 / 4);
  });

  it('reads one macro gap, zero when absent', () => {
    expect(gapOf(day(false), 'protein')).toBe(-10);
    expect(gapOf(day(false), 'carbs')).toBe(0);
  });
});
