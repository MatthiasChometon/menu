import { beforeEach, describe, expect, it } from 'vitest';
import { useStepList } from './useStepList';

beforeEach((): void => {
  useTimers().clear();
});

const STEPS = ['Émincer.', 'Laisser mijoter 25 min à couvert.'];

describe('the state of the step list', () => {
  it('ticks a step off, counts it in the progress and unticks it', () => {
    const { toggleStep, isDone, progress, allDone } = useStepList(
      () => STEPS,
      () => [],
      () => 'Riz',
    );

    toggleStep(0);
    expect(isDone(0)).toBe(true);
    expect(progress.value).toBe(50);
    expect(allDone.value).toBe(false);

    toggleStep(1);
    expect(allDone.value).toBe(true);

    toggleStep(0);
    expect(isDone(0)).toBe(false);
  });

  it('resets every tick', () => {
    const { toggleStep, resetSteps, progress } = useStepList(
      () => STEPS,
      () => [],
      () => undefined,
    );

    toggleStep(0);
    resetSteps();

    expect(progress.value).toBe(0);
  });

  it('arms a timer once for a step that has a duration', () => {
    const { armTimer, isArmed } = useStepList(
      () => STEPS,
      () => [],
      () => 'Riz',
    );

    armTimer(1, STEPS[1] ?? '');
    armTimer(1, STEPS[1] ?? '');

    expect(isArmed(1)).toBe(true);
    expect(useTimers().timersAt(Date.now())).toHaveLength(1);
  });

  it('arms nothing for a step without a duration', () => {
    const { armTimer, isArmed } = useStepList(
      () => STEPS,
      () => [],
      () => undefined,
    );

    armTimer(0, STEPS[0] ?? '');

    expect(isArmed(0)).toBe(false);
  });
});
