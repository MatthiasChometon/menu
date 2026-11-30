import { describe, expect, it } from 'vitest';
import { budgetOveragePercent } from './budget';

describe('budgetOveragePercent', () => {
  it('penalises nothing without a budget or under it', () => {
    expect(budgetOveragePercent(120, undefined)).toBe(0);
    expect(budgetOveragePercent(80, 100)).toBe(0);
  });

  it('reads the overspend as a percentage of the budget', () => {
    expect(budgetOveragePercent(120, 100)).toBe(20);
  });
});
