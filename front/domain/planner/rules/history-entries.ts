import { MAX_HISTORY_ENTRIES } from '../constants';

export const byMostRecent = (left: ComposedWeekEntry, right: ComposedWeekEntry): number =>
  right.composedAt.localeCompare(left.composedAt);

/** Replaces a week's entry if it was already recorded, keeping the list
 *  bounded and most-recent first. */
export const withEntryUpserted = (
  entries: ComposedWeekEntry[],
  entry: ComposedWeekEntry,
  maxEntries: number = MAX_HISTORY_ENTRIES,
): ComposedWeekEntry[] =>
  [entry, ...entries.filter((existing): boolean => existing.weekOf !== entry.weekOf)]
    .sort(byMostRecent)
    .slice(0, maxEntries);
