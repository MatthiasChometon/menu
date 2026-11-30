import { describe, expect, it } from 'vitest';
import type { WeightEntry } from '../types/weight.type';
import { chronological } from './chronological';

const entry = (date: string, kg: number): WeightEntry => ({ id: date, date, kg }) as WeightEntry;

describe('chronological', () => {
  it('puts the oldest weigh-in first', () => {
    const ordered = chronological([entry('2026-08-08', 81), entry('2026-08-01', 80)]);

    expect(ordered.map((item): string => item.date)).toEqual(['2026-08-01', '2026-08-08']);
  });

  it('leaves the diary it was given untouched', () => {
    const diary = [entry('2026-08-08', 81), entry('2026-08-01', 80)];

    chronological(diary);

    expect(diary.map((item): string => item.date)).toEqual(['2026-08-08', '2026-08-01']);
  });
});
