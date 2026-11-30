import { describe, expect, it } from 'vitest';
import { isWeekAdherence } from './adherence.guards';

describe('isWeekAdherence', () => {
  it('reads a complete tally', () => {
    expect(isWeekAdherence({ weekOf: '2026-11-23', eatenCount: 3, totalCount: 5, rate: 0.6 })).toBe(
      true,
    );
  });

  it('rejects a tally missing a field or holding the wrong type', () => {
    expect(isWeekAdherence({ weekOf: '2026-11-23', eatenCount: 3, totalCount: 5 })).toBe(false);
    expect(
      isWeekAdherence({ weekOf: '2026-11-23', eatenCount: '3', totalCount: 5, rate: 0.6 }),
    ).toBe(false);
    expect(isWeekAdherence(null)).toBe(false);
  });
});
