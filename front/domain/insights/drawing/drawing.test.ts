import { describe, expect, it } from 'vitest';
import { recordingContext, testPalette } from '../../../infrastructure/ui/testing/recordingContext';
import type { MonthlyCardData } from '../types/monthly-card.type';
import { drawDishes } from './dishes';
import { drawHeader } from './header';
import { drawStatRow } from './stat-row';
import { drawStats } from './stats';

const data = (dishNames: string[]): MonthlyCardData => ({
  wordmark: 'LE MENU',
  title: 'Bilan',
  weightLabel: 'Poids',
  weightValue: '+1.0 kg',
  adherenceLabel: 'Suivi',
  adherenceValue: '90%',
  budgetLabel: 'Budget',
  budgetValue: '60 €',
  dishesLabel: 'Plats',
  dishNames,
  footer: 'pied',
});

describe('drawHeader', () => {
  it('writes the wordmark, then the title', () => {
    const { ctx, calls } = recordingContext();

    drawHeader(ctx, testPalette, data([]));

    expect(calls).toEqual([
      'textAlign = left',
      'fillStyle = primary',
      'font = 600 28px "Instrument Sans", sans-serif',
      'fillText(LE MENU, 104, 146)',
      'fillStyle = text',
      'font = 400 56px "Instrument Serif", serif',
      'fillText(Bilan, 104, 216)',
    ]);
  });
});

describe('drawStatRow', () => {
  it('draws the tile, then its label and its value', () => {
    const { ctx, calls } = recordingContext();

    drawStatRow(ctx, testPalette, 300, 'Poids', '+1.0 kg');

    expect(calls).toEqual([
      'beginPath()',
      'moveTo(128, 300)',
      'arcTo(976, 300, 976, 450, 24)',
      'arcTo(976, 450, 104, 450, 24)',
      'arcTo(104, 450, 104, 300, 24)',
      'arcTo(104, 300, 976, 300, 24)',
      'closePath()',
      'fillStyle = canvas',
      'fill()',
      'textAlign = left',
      'fillStyle = muted',
      'font = 500 26px "Instrument Sans", sans-serif',
      'fillText(Poids, 136, 352)',
      'fillStyle = text',
      'font = 700 52px "Instrument Sans", sans-serif',
      'fillText(+1.0 kg, 136, 416)',
    ]);
  });
});

describe('drawStats', () => {
  it('stacks the three rows and returns the y where the dishes start', () => {
    const { ctx, calls } = recordingContext();

    const below = drawStats(ctx, testPalette, data([]));

    const texts = calls.filter((call): boolean => call.startsWith('fillText(')).join(' ');
    expect(texts).toBe(
      'fillText(Poids, 136, 318) fillText(+1.0 kg, 136, 382) ' +
        'fillText(Suivi, 136, 492) fillText(90%, 136, 556) ' +
        'fillText(Budget, 136, 666) fillText(60 €, 136, 730)',
    );
    expect(below).toBe(266 + 3 * 174);
  });
});

describe('drawDishes', () => {
  it('draws nothing when there is no favourite dish', () => {
    const { ctx, calls } = recordingContext();

    drawDishes(ctx, testPalette, data([]), 800);

    expect(calls).toEqual([]);
  });

  it('writes the title, then one line per dish', () => {
    const { ctx, calls } = recordingContext();

    drawDishes(ctx, testPalette, data(['Riz', 'Poulet']), 800);

    expect(calls).toEqual([
      'textAlign = left',
      'fillStyle = muted',
      'font = 500 24px "Instrument Sans", sans-serif',
      'fillText(Plats, 104, 800)',
      'fillStyle = text',
      'font = 600 30px "Instrument Sans", sans-serif',
      'fillText(· Riz, 104, 844)',
      'fillText(· Poulet, 104, 888)',
    ]);
  });
});
