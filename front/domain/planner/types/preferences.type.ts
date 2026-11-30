/** What the composer should avoid, or lean towards, when it picks or suggests
 *  dishes on its own. Kept on the device, not the account: these are steering
 *  hints for this browser's composing sessions, not part of the week itself. */
export type PlannerPreferences = {
  /** Kinds of the savoury dish never picked automatically — "no fish" and the
   *  like. The reader can still choose one by hand; this only steers the
   *  generator and the suggestions away from it. */
  excludedKinds: DishKind[];
  /** No automatic pick takes longer than this to cook. Undefined means no cap. */
  maxPrepMinutes: number | undefined;
  /** No dish should repeat more than this many times across the window.
   *  Undefined leaves the usual floor per group as the only rule. */
  maxRepeatsPerWeek: number | undefined;
  /** What the week should cost, in euros. Undefined leaves cost out of the
   *  picture entirely — nothing is scored against it and nothing is shown. */
  weeklyBudget: number | undefined;
};
