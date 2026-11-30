import type { MonthlyRecap } from '../composables/useMonthlyRecap';

const NO_VALUE = '—';

export const weightValueOf = (recap: MonthlyRecap): string =>
  recap.weightGainedKg === undefined
    ? NO_VALUE
    : `${recap.weightGainedKg > 0 ? '+' : ''}${recap.weightGainedKg.toFixed(1)} kg`;

export const budgetValueOf = (recap: MonthlyRecap): string =>
  recap.averageBudget === undefined ? NO_VALUE : `${Math.round(recap.averageBudget)} €`;
