/** A week as it stood the last time it was spread across its days — kept on
 *  the device so the composer can look back without an account. */
export type ComposedWeekEntry = {
  weekOf: string;
  composedAt: string;
  chosen: Partial<Record<RecipeSlot, string[]>>;
};

/** The reader's own take on how many weeks the variety window should span.
 *  Kept apart from the entries themselves, and as an object rather than a
 *  bare number, because a raw `undefined` default does not round-trip
 *  through JSON the way a missing object key does. */
export type HistorySettings = { varietyWindowWeeks: number | undefined };
