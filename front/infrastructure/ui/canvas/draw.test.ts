import { describe, expect, it } from 'vitest';
import { recordingContext, testPalette } from '../testing/recordingContext';
import { drawCardFooter, drawCardFrame, roundedRectPath } from './draw';

describe('roundedRectPath', () => {
  it('traces the four corners in order', () => {
    const { ctx, calls } = recordingContext();

    roundedRectPath(ctx, 10, 20, 100, 50, 8);

    expect(calls).toEqual([
      'beginPath()',
      'moveTo(18, 20)',
      'arcTo(110, 20, 110, 70, 8)',
      'arcTo(110, 70, 10, 70, 8)',
      'arcTo(10, 70, 10, 20, 8)',
      'arcTo(10, 20, 110, 20, 8)',
      'closePath()',
    ]);
  });
});

describe('drawCardFrame', () => {
  it('paints the canvas, then the bordered surface', () => {
    const { ctx, calls } = recordingContext();

    drawCardFrame(ctx, testPalette);

    expect(calls).toEqual([
      'fillStyle = canvas',
      'fillRect(0, 0, 1080, 1350)',
      'beginPath()',
      'moveTo(96, 56)',
      'arcTo(1024, 56, 1024, 1294, 40)',
      'arcTo(1024, 1294, 56, 1294, 40)',
      'arcTo(56, 1294, 56, 56, 40)',
      'arcTo(56, 56, 1024, 56, 40)',
      'closePath()',
      'fillStyle = surface',
      'fill()',
      'lineWidth = 2',
      'strokeStyle = border',
      'stroke()',
    ]);
  });
});

describe('drawCardFooter', () => {
  it('centres the footer near the bottom, then goes back to left alignment', () => {
    const { ctx, calls } = recordingContext();

    drawCardFooter(ctx, testPalette, 'menu.example');

    expect(calls).toEqual([
      'textAlign = center',
      'fillStyle = dimmed',
      'font = 500 24px "Instrument Sans", sans-serif',
      'fillText(menu.example, 540, 1258)',
      'textAlign = left',
    ]);
  });
});
