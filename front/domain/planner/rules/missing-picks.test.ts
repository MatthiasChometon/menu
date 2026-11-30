import { describe, expect, it } from 'vitest';
import { missingPicks } from './missing-picks';

const limitsOf = (): { min: number } => ({ min: 2 });

describe('missing picks', () => {
  it('counts what each group lacks to reach its floor', () => {
    expect(missingPicks(['main', 'snack'], { main: ['a'] }, limitsOf)).toBe(3);
  });

  it('does not let a surplus offset another group', () => {
    expect(missingPicks(['main', 'snack'], { main: ['a', 'b', 'c'], snack: [] }, limitsOf)).toBe(2);
  });

  it('is zero once every floor is met', () => {
    expect(missingPicks(['main'], { main: ['a', 'b'] }, limitsOf)).toBe(0);
  });

  it('is zero with no group', () => {
    expect(missingPicks([], {}, limitsOf)).toBe(0);
  });
});
