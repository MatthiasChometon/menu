import { describe, expect, it } from 'vitest';
import { findActiveSetupStep, resolveSetupStepState } from './setup-step';

describe('findActiveSetupStep', () => {
  it('points at the first step not yet done', () => {
    expect(findActiveSetupStep(false, false)).toBe(1);
    expect(findActiveSetupStep(false, true)).toBe(1);
    expect(findActiveSetupStep(true, false)).toBe(2);
    expect(findActiveSetupStep(true, true)).toBe(0);
  });
});

describe('resolveSetupStepState', () => {
  it('is done whenever the step is done', () => {
    expect(resolveSetupStepState(2, 1, true)).toBe('done');
  });

  it('is active on the active step and locked after it', () => {
    expect(resolveSetupStepState(2, 2, false)).toBe('active');
    expect(resolveSetupStepState(1, 2, false)).toBe('locked');
  });
});
