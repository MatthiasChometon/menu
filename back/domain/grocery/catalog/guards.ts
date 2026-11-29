import type { RawEntry } from './raw-entry.type';

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isOptional = (value: unknown, type: 'string' | 'number'): boolean =>
  value === undefined || typeof value === type;

// An entry is usable only when it carries what an order needs: a barcode to
// ask the shop for, a name and the size that turns grams into units.
export const isRawEntry = (value: unknown): value is RawEntry =>
  isRecord(value) &&
  typeof value.ean === 'string' &&
  typeof value.name === 'string' &&
  typeof value.size === 'number' &&
  isOptional(value.packagingObserved, 'string') &&
  isOptional(value.price, 'number');
