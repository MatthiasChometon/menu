import { GROUP_LIMITS, GROUP_ORDER, GROUP_SLOTS } from '../constants';

// The dishes a stored week was built from, read back out of the days. The
// account keeps the week, not the shortlist that produced it — and coming
// back to a week with the grid empty reads as if the week had been lost.
export const chosenFrom = (stored: PlannedWeek): Partial<Record<RecipeSlot, string[]>> =>
  Object.fromEntries(
    GROUP_ORDER.map((group): [RecipeSlot, string[]] => [
      group,
      [
        ...new Set(
          Object.values(stored.days).flatMap((slots): string[] =>
            GROUP_SLOTS[group]
              .map((slot): string | undefined => slots[slot])
              .filter((id): id is string => id !== undefined),
          ),
        ),
      ].slice(0, GROUP_LIMITS[group].max),
    ]),
  );
