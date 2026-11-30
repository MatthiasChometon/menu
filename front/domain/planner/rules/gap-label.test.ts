import { describe, expect, it } from 'vitest';
import { gainLabel, gapLabel } from './gap-label';

describe('gap label', () => {
  it('signs an excess and rounds it', () => {
    expect(gapLabel(12.4)).toBe('+12 %');
  });

  it('leaves a shortfall with its own minus', () => {
    expect(gapLabel(-33.2)).toBe('-33 %');
  });

  it('writes no sign on zero', () => {
    expect(gapLabel(0)).toBe('0 %');
  });
});

describe('gain label', () => {
  it('signs a gain and rounds it', () => {
    expect(gainLabel(8.6)).toBe('+9');
  });

  it('leaves a loss with its own minus', () => {
    expect(gainLabel(-4.2)).toBe('-4');
  });

  it('writes no sign on zero', () => {
    expect(gainLabel(0)).toBe('0');
  });
});
