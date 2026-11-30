const { isArrayOf } = useStoredValue();

const isString = (value: unknown): value is string => typeof value === 'string';

const isChosen = (value: unknown): value is ComposedWeekEntry['chosen'] =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every(isArrayOf(isString));

export const isEntry = (value: unknown): value is ComposedWeekEntry =>
  typeof value === 'object' &&
  value !== null &&
  'weekOf' in value &&
  isString(value.weekOf) &&
  'composedAt' in value &&
  isString(value.composedAt) &&
  'chosen' in value &&
  isChosen(value.chosen);

export const isHistorySettings = (value: unknown): value is HistorySettings =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  (!('varietyWindowWeeks' in value) ||
    value.varietyWindowWeeks === undefined ||
    (typeof value.varietyWindowWeeks === 'number' && Number.isFinite(value.varietyWindowWeeks)));
