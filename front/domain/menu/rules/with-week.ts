import type { WeekAdherence } from '../types/adherence.type';

// The history with this week's tally in place of any earlier one for the same
// week, oldest first.
export const withWeek = (history: WeekAdherence[], entry: WeekAdherence): WeekAdherence[] =>
  [...history.filter((week): boolean => week.weekOf !== entry.weekOf), entry].sort(
    (left, right): number => left.weekOf.localeCompare(right.weekOf),
  );
