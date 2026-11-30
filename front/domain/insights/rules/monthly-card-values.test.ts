import { describe, expect, it } from 'vitest';
import type { MonthlyRecap } from '../composables/useMonthlyRecap';
import { budgetValueOf, weightValueOf } from './monthly-card-values';

const recapWith = (partial: Partial<MonthlyRecap>): MonthlyRecap => ({
  weightGainedKg: undefined,
  averageBudget: undefined,
  averageAdherenceRate: 0,
  favoriteDishes: [],
  weeksCovered: 0,
  ...partial,
});

describe('weightValueOf', () => {
  it('shows a dash when no weight is known', () => {
    expect(weightValueOf(recapWith({}))).toBe('—');
  });

  it('signs a gain and keeps one decimal', () => {
    expect(weightValueOf(recapWith({ weightGainedKg: 1.26 }))).toBe('+1.3 kg');
  });

  it('leaves a loss with its own minus sign', () => {
    expect(weightValueOf(recapWith({ weightGainedKg: -0.5 }))).toBe('-0.5 kg');
  });
});

describe('budgetValueOf', () => {
  it('shows a dash when no budget is known', () => {
    expect(budgetValueOf(recapWith({}))).toBe('—');
  });

  it('rounds to whole euros', () => {
    expect(budgetValueOf(recapWith({ averageBudget: 61.6 }))).toBe('62 €');
  });
});
