import { describe, expect, it } from 'vitest';
import { verdictsOf } from './verdicts';

const macros = (kcal: number): Macros => ({ kcal, protein: 100, fat: 100, carbs: 100, fiber: 100 });

describe('verdictsOf', () => {
  it('measures each macro against its target and tolerance', () => {
    const verdicts = verdictsOf(macros(1100), macros(1000), { default: 5, kcal: 4 });
    const kcal = verdicts.find((verdict): boolean => verdict.macro === 'kcal');

    expect(kcal?.gapPercent).toBeCloseTo(10);
    expect(kcal?.isWithinTolerance).toBe(false);
    expect(verdicts.filter((verdict): boolean => verdict.isWithinTolerance)).toHaveLength(4);
  });

  it('reads a zero target as no gap', () => {
    expect(verdictsOf(macros(5), macros(0), { default: 5 })[0]?.gapPercent).toBe(0);
  });
});
