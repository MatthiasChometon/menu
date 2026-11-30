import type { WeightEntry } from '../types/weight.type';

// Oldest first. The one place the diary is put in date order: the trend, the
// target corridor, the coach and the chart all read it this way.
export const chronological = (entries: WeightEntry[]): WeightEntry[] =>
  [...entries].sort((a, b): number => a.date.localeCompare(b.date));
