import { GroceryJob, GroceryJobEvent } from './model';
import type { EventRecord, JobRecord } from './type';

export const toJob = (record: JobRecord, events: GroceryJobEvent[]): GroceryJob => ({
  id: record.id,
  weekOf: record.weekOf,
  status: record.status,
  alertThresholdCents: record.alertThresholdCents ?? undefined,
  createdAt: record.createdAt,
  startedAt: record.startedAt ?? undefined,
  finishedAt: record.finishedAt ?? undefined,
  productsCents: record.productsCents ?? undefined,
  deliveryFeesCents: record.deliveryFeesCents ?? undefined,
  shortOfMinimumCents: record.shortOfMinimumCents ?? undefined,
  // A run that never reported a total has not gone over anything.
  overThreshold:
    record.alertThresholdCents !== null &&
    record.productsCents !== null &&
    record.productsCents > record.alertThresholdCents,
  events,
  lines: [],
  slotWindows: [],
});

export const toEvent = (record: EventRecord): GroceryJobEvent => {
  const details = record.payload ?? {};

  return {
    id: record.id,
    kind: record.kind,
    at: record.at,
    foodId: details.foodId,
    label: details.label,
    detail: details.detail,
  };
};
