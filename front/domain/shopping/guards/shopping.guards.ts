import type { Eater } from '../../profile/composables/useHouseholdQuantities';

// What the shopping slice reads back from the device's storage: one home for
// every check, so the basket, the pantry, the household copy and the spend note
// cannot each grow their own idea of a valid value.
export const isString = (value: unknown): value is string => typeof value === 'string';

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export const isEater = (value: unknown): value is Eater =>
  isObject(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  isObject(value.targets) &&
  typeof value.targets.kcal === 'number';

// Nothing entered yet (null), or an amount actually paid.
export const isSpend = (value: unknown): value is number | null =>
  value === null || (typeof value === 'number' && Number.isFinite(value) && value > 0);
