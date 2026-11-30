import { describe, expect, it, vi } from 'vitest';

const form = (): ReturnType<typeof useProfileForm> =>
  useProfileForm({ initial: undefined, save: () => undefined, onSaved: vi.fn() });

describe('useProfileForm', () => {
  it('starts on the first step', () => {
    const { stepIndex, currentStep, isLast } = form();

    expect(stepIndex.value).toBe(0);
    expect(currentStep.value).toBe('goal');
    expect(isLast.value).toBe(false);
  });

  it('moves forward one step at a time', async () => {
    const { stepIndex, currentStep, next } = form();

    await next();

    expect(stepIndex.value).toBe(1);
    expect(currentStep.value).toBe('sex');
  });

  it('goes back, and stops at the first step', async () => {
    const { stepIndex, next, back } = form();
    await next();

    back();
    back();

    expect(stepIndex.value).toBe(0);
  });

  it('has no summary row before the targets were previewed', () => {
    expect(form().summaryRows.value).toEqual([]);
  });
});
