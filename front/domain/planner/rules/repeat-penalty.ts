import { DEFAULT_VARIETY_WINDOW_WEEKS, PEAK_REPEAT_PENALTY } from '../constants';

/** How many weeks ago a dish last appeared, 0 for the most recent of the
 *  windows besides the one being worked on. Undefined for a dish that never
 *  appeared inside the window at all. Pure so it is testable without
 *  touching localStorage. */
export const weeksAgoOf = (
  entries: ComposedWeekEntry[],
  excludingWeek: string,
  recipeId: string,
  windowWeeks: number = DEFAULT_VARIETY_WINDOW_WEEKS,
): number | undefined => {
  // Counted by the calendar, not by how many weeks happened to be composed in
  // between: a dish three weeks back is three weeks back whether or not the two
  // weeks since were ever planned. The window is a span of time, not a count.
  const weeksAgo = entries
    .filter((entry): boolean => entry.weekOf !== excludingWeek)
    .filter((entry): boolean =>
      Object.values(entry.chosen).some((ids): boolean => ids.includes(recipeId)),
    )
    .map((entry): number => weeksBetween(entry.weekOf, excludingWeek) - 1)
    .filter((distance): boolean => distance >= 0 && distance < windowWeeks);

  return weeksAgo.length === 0 ? undefined : Math.min(...weeksAgo);
};

/** How much a dish should lose against the others for having shown up in a
 *  recent week — not a ban, a nudge: the closer that week sits, the more it
 *  should lose, tapering to nothing at the edge of the window. */
export const repeatPenaltyOf = (
  entries: ComposedWeekEntry[],
  excludingWeek: string,
  recipeId: string,
  windowWeeks: number = DEFAULT_VARIETY_WINDOW_WEEKS,
): number => {
  const weeksAgo = weeksAgoOf(entries, excludingWeek, recipeId, windowWeeks);
  if (weeksAgo === undefined) return 0;

  return (PEAK_REPEAT_PENALTY * (windowWeeks - weeksAgo)) / windowWeeks;
};
