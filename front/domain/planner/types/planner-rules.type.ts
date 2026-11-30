export type GroupLimits = { min: number; max: number };

export type PlannerRules = {
  macroOrder: readonly (keyof Macros)[];
  /** Which pool fills a meal slot. */
  slotRecipes: Record<MealSlot, RecipeSlot>;
  /** Which meals a chosen dish of a group fills. */
  groupSlots: Record<RecipeSlot, MealSlot[]>;
  /** The groups the composer walks through on its own. */
  groupOrder: readonly RecipeSlot[];
  /** One screen per step, each one or more groups. */
  steps: readonly (readonly RecipeSlot[])[];
  /** How many dishes a group needs for the week to hold together, and how many
   *  keep it cookable. */
  limits: Record<RecipeSlot, GroupLimits>;
  /** The tolerance used when the latest menu does not carry its own. */
  defaultTolerance: MacroTolerance;
  /** Below this gap the spread absorbs the difference, and saying anything would
   *  only send somebody hunting for a dish to fix a gap they do not have. */
  balanceTolerance: number;
};
