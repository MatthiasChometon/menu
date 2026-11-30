import { describe, expect, it } from 'vitest';
import { energyOf } from './energy';

const macros = (protein: number, carbs: number, fat: number): Macros => ({
  kcal: 0,
  protein,
  carbs,
  fat,
  fiber: 0,
});

describe('energyOf', () => {
  it('counts 4 kcal per gram of protein and carbs, 9 per gram of fat', () => {
    expect(energyOf(macros(10, 20, 5))).toEqual({ protein: 40, carbs: 80, fat: 45, total: 165 });
  });

  it('never returns a zero total, so shares can divide by it', () => {
    expect(energyOf(macros(0, 0, 0)).total).toBe(1);
  });
});
