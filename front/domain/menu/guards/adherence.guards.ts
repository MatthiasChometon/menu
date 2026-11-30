import type { WeekAdherence } from '../types/adherence.type';

export const isWeekAdherence = (value: unknown): value is WeekAdherence =>
  typeof value === 'object' &&
  value !== null &&
  'weekOf' in value &&
  typeof value.weekOf === 'string' &&
  'eatenCount' in value &&
  typeof value.eatenCount === 'number' &&
  'totalCount' in value &&
  typeof value.totalCount === 'number' &&
  'rate' in value &&
  typeof value.rate === 'number';
