import { describe, expect, it } from 'vitest';
import { progressOf, shortTextOf, timerLabelOf, toggled, withAdded } from './step-list';

describe('the label of a timer', () => {
  it('keeps a short step whole and trims it', () => {
    expect(shortTextOf('  Laisser mijoter.  ')).toBe('Laisser mijoter.');
  });

  it('cuts a long step at 42 characters with an ellipsis', () => {
    const text = 'a'.repeat(60);

    expect(shortTextOf(text)).toBe(`${'a'.repeat(42)}…`);
  });

  it('names the recipe first when there is one', () => {
    expect(timerLabelOf('Cuire', 'Riz')).toBe('Riz · Cuire');
    expect(timerLabelOf('Cuire', undefined)).toBe('Cuire');
  });
});

describe('the progress of the steps', () => {
  it('is a percentage of the steps done, zero when there are none', () => {
    expect(progressOf(1, 4)).toBe(25);
    expect(progressOf(0, 0)).toBe(0);
  });
});

describe('the sets of steps', () => {
  it('flips a step in and out without touching the original', () => {
    const none = new Set<number>();
    const one = toggled(none, 2);

    expect([...one]).toEqual([2]);
    expect(none.size).toBe(0);
    expect(toggled(one, 2).size).toBe(0);
  });

  it('adds a step to a copy', () => {
    const none = new Set<number>();

    expect([...withAdded(none, 1)]).toEqual([1]);
    expect(none.size).toBe(0);
  });
});
