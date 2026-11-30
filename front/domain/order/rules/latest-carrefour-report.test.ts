import { describe, expect, it } from 'vitest';
import type { GroceryDevice } from '../composables/useGroceryDevices';
import { findLatestCarrefourReport } from './latest-carrefour-report';

const device = (id: string, signedIn: boolean | null, checkedAt: string | null): GroceryDevice =>
  ({
    id,
    label: id,
    carrefourSignedIn: signedIn,
    carrefourCheckedAt: checkedAt,
  }) as GroceryDevice;

describe('findLatestCarrefourReport', () => {
  it('returns the device with the newest report', () => {
    const latest = findLatestCarrefourReport([
      device('old', true, '2026-11-01T10:00:00Z'),
      device('new', false, '2026-11-02T10:00:00Z'),
    ]);

    expect(latest?.id).toBe('new');
  });

  it('ignores devices that never reported', () => {
    const latest = findLatestCarrefourReport([
      device('silent', null, null),
      device('half', true, null),
      device('reported', true, '2026-11-01T10:00:00Z'),
    ]);

    expect(latest?.id).toBe('reported');
  });

  it('returns nothing when no device reported', () => {
    expect(findLatestCarrefourReport([device('silent', null, null)])).toBeUndefined();
    expect(findLatestCarrefourReport([])).toBeUndefined();
  });
});
