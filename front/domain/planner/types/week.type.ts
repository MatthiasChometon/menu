/** What has been chosen for a week: one recipe per slot, nothing more. */
export type PlannedWeek = {
  weekOf: string;
  /** Day → slot → recipe id. A missing slot is a meal not yet decided. */
  days: Partial<Record<DayKey, Partial<Record<MealSlot, string>>>>;
};

export type PlannedMeal = {
  slot: MealSlot;
  recipe: Recipe;
  quantities: FoodQuantity[];
  macros: Macros;
};

export type MacroVerdict = {
  macro: keyof Macros;
  actual: number;
  target: number;
  /** Signed distance from the target, in percent. */
  gapPercent: number;
  isWithinTolerance: boolean;
};

export type PlannedDay = {
  key: DayKey;
  meals: PlannedMeal[];
  macros: Macros;
  verdicts: MacroVerdict[];
  /** Every macro inside its tolerance — the day is servable as it stands. */
  isValid: boolean;
  /** The dishes chosen cannot reach the targets by scaling portions alone. */
  isImpossible: boolean;
};

/** A day as the API returns it, before its enums are translated back. */
export type ApiPlannedDay = {
  day: string;
  meals: { slot: string; recipeId: string }[];
};

/** Which meal slots are pinned, day by day. A locked slot keeps its dish
 *  through a spread, an improve pass, or a one-click generation — the reader
 *  is telling the composer "not this one" rather than picking it again every
 *  time the week is rebuilt. */
export type LockedSlots = Partial<Record<DayKey, Partial<Record<MealSlot, true>>>>;

/** A week being worked on but not saved, held while another one is looked at. */
export type WeekDraft = {
  plan: PlannedWeek;
  chosen: Partial<Record<RecipeSlot, string[]>>;
  spreadFrom: string;
  isDirty: boolean;
  locked: LockedSlots;
};
