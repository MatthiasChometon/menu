// The aromatics count towards the progress too: the basket is not done while
// the garlic is still on the shelf. What is already in the pantry does not.
export const activeIdsOf = (groups: ShoppingGroup[], seasonings: Seasoning[]): string[] => [
  ...groups.flatMap((group): string[] => group.lines.map((line): string => line.food.id)),
  ...seasonings.map((seasoning): string => seasoning.id),
];

export const pickedCountOf = (pickedIds: string[], activeIds: string[]): number =>
  pickedIds.filter((id): boolean => activeIds.includes(id)).length;

export const isBasketComplete = (totalLines: number, pickedCount: number): boolean =>
  totalLines > 0 && pickedCount === totalLines;

// What the aisles add up to: the whole basket, or what is left of it once the
// pantry has been taken out, depending on which groups are handed in.
export const priceTotalOf = (groups: ShoppingGroup[]): number =>
  groups.reduce((total, group): number => total + group.price, 0);

// How far along the basket is, as the width of the bar in percent.
export const pickedPercentOf = (pickedCount: number, totalLines: number): number =>
  totalLines === 0 ? 0 : (pickedCount / totalLines) * 100;
