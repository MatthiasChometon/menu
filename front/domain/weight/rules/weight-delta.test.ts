import { describe, expect, it } from 'vitest';
import { weightDeltaOf } from './weight-delta';

describe('weightDeltaOf', () => {
  it('has no delta for the oldest entry', () => {
    expect(weightDeltaOf(80, undefined)).toBeUndefined();
  });

  it('signs a gain with a plus', () => {
    expect(weightDeltaOf(80.4, 80)).toEqual({ label: '+0.4', isGain: true });
  });

  it('keeps the minus of a loss', () => {
    expect(weightDeltaOf(79.5, 80)).toEqual({ label: '-0.5', isGain: false });
  });

  it('counts an unchanged weight as a gain, signed with a plus', () => {
    expect(weightDeltaOf(80, 80)).toEqual({ label: '+0.0', isGain: true });
  });
});
