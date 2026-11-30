// How many dishes the groups still lack to reach their floor. A group past its
// floor contributes nothing: surplus in one never makes up for another.
export const missingPicks = (
  groups: readonly RecipeSlot[],
  chosen: Partial<Record<RecipeSlot, readonly string[]>>,
  limitsOf: (group: RecipeSlot) => { min: number },
): number =>
  groups.reduce((total, group): number => {
    const picked = (chosen[group] ?? []).length;
    return total + Math.max(0, limitsOf(group).min - picked);
  }, 0);
