import { describe, expect, it } from 'vitest';
import { isDayComplete, streakEndingAt } from './streak';

const ALL: ReminderId[] = ['creatine', 'water', 'vitaminD'];

describe('isDayComplete', () => {
  it('needs every reminder checked', () => {
    expect(isDayComplete({ '2026-08-10': ALL }, '2026-08-10')).toBe(true);
    expect(isDayComplete({ '2026-08-10': ['water'] }, '2026-08-10')).toBe(false);
  });

  it('is not complete for a day with no record', () => {
    expect(isDayComplete({}, '2026-08-10')).toBe(false);
  });
});

describe('streakEndingAt', () => {
  it('counts the consecutive complete days up to today', () => {
    const records = { '2026-08-09': ALL, '2026-08-10': ALL };

    expect(streakEndingAt(records, '2026-08-10')).toBe(2);
  });

  it('keeps a streak alive while today is unfinished', () => {
    const records = { '2026-08-08': ALL, '2026-08-09': ALL, '2026-08-10': ['water' as const] };

    expect(streakEndingAt(records, '2026-08-10')).toBe(2);
  });

  it('stops at the first broken day', () => {
    const records = { '2026-08-07': ALL, '2026-08-09': ALL, '2026-08-10': ALL };

    expect(streakEndingAt(records, '2026-08-10')).toBe(2);
  });

  it('is zero with nothing recorded', () => {
    expect(streakEndingAt({}, '2026-08-10')).toBe(0);
  });
});
