// A dish kind can be turned off and back on without the exclusion list
// growing duplicates or losing order — order only matters for the chips.
export const withExclusionToggled = (excludedKinds: DishKind[], kind: DishKind): DishKind[] =>
  excludedKinds.includes(kind)
    ? excludedKinds.filter((entry): boolean => entry !== kind)
    : [...excludedKinds, kind];

// Whether a dish passes the preferences, for the generator and the
// suggestions to filter their candidates with. Kept pure and separate from
// the composable so it is trivial to test against plain recipes.
export const isEligible = (
  preferences: PlannerPreferences,
  kind: DishKind,
  prepMinutes: number,
): boolean =>
  !preferences.excludedKinds.includes(kind) &&
  (preferences.maxPrepMinutes === undefined || prepMinutes <= preferences.maxPrepMinutes);
