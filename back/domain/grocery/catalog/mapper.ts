import { isRawEntry, isRecord } from './guards';
import type { RawEntry } from './raw-entry.type';
import { ObservedProduct } from './type';

const toProduct = (foodId: string, entry: RawEntry): ObservedProduct => ({
  foodId,
  ean: entry.ean,
  name: entry.name,
  size: entry.size,
  packaging: entry.packagingObserved,
  priceCents: entry.price === undefined ? undefined : Math.round(entry.price * 100),
});

// The reference is a file on disk, so nothing about its shape is taken for
// granted: the leading comment string and any incomplete entry are skipped.
export const productsFromReference = (reference: unknown): ObservedProduct[] =>
  isRecord(reference)
    ? Object.entries(reference)
        .filter((entry): entry is [string, RawEntry] => isRawEntry(entry[1]))
        .map(([foodId, entry]): ObservedProduct => toProduct(foodId, entry))
    : [];
