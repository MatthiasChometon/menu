export const isOverrideKind = (value: unknown): value is MealOverrideKind =>
  value === 'eatingOut' || value === 'cheatMeal';
