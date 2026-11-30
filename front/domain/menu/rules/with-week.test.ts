import { describe, expect, it } from 'vitest';
import type { WeekAdherence } from '../types/adherence.type';
import { withWeek } from './with-week';

const week = (weekOf: string, eatenCount: number): WeekAdherence => ({
  weekOf,
  eatenCount,
  totalCount: 10,
  rate: eatenCount / 10,
});

describe('withWeek', () => {
  it('adds a new week and keeps the history oldest first', () => {
    const result = withWeek([week('2026-11-23', 5)], week('2026-11-16', 2));

    expect(result.map((entry): string => entry.weekOf)).toEqual(['2026-11-16', '2026-11-23']);
  });

  it('replaces the entry of the same week', () => {
    const result = withWeek([week('2026-11-23', 5)], week('2026-11-23', 8));

    expect(result).toEqual([week('2026-11-23', 8)]);
  });
});
