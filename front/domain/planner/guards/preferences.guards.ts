const { isArrayOf } = useStoredValue();

const isDishKind = (value: unknown): value is DishKind =>
  value === 'fish' || value === 'meat' || value === 'veggie';

// An optional number is absent (JSON drops undefined) or a real number.
const isOptionalNumber = (value: unknown): boolean =>
  value === undefined || (typeof value === 'number' && Number.isFinite(value));

export const isPreferences = (value: unknown): value is PlannerPreferences =>
  typeof value === 'object' &&
  value !== null &&
  'excludedKinds' in value &&
  isArrayOf(isDishKind)(value.excludedKinds) &&
  (!('maxPrepMinutes' in value) || isOptionalNumber(value.maxPrepMinutes)) &&
  (!('maxRepeatsPerWeek' in value) || isOptionalNumber(value.maxRepeatsPerWeek)) &&
  (!('weeklyBudget' in value) || isOptionalNumber(value.weeklyBudget));
