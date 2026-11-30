import { describe, expect, it } from 'vitest';
import { recordingContext } from '../../../infrastructure/ui/testing/recordingContext';
import type { WeekShareData, WeekSharePalette } from '../types/share.type';
import { drawDonut } from './donut';
import { drawHeader } from './header';
import { donutLayout, statTilesY } from './layout';
import { drawMacroRows } from './macro-rows';
import { drawStats } from './stats';

const palette: WeekSharePalette = {
  canvas: 'canvas',
  surface: 'surface',
  border: 'border',
  text: 'text',
  textMuted: 'muted',
  textDimmed: 'dimmed',
  primary: 'primary',
  energy: { protein: 'p', carbs: 'c', fat: 'f' },
};

const data: WeekShareData = {
  wordmark: 'LE MENU',
  weekLabel: 'Semaine du 1 septembre',
  avgKcal: 3100.4,
  kcalUnitLabel: 'kcal',
  avgMacros: { kcal: 3100, protein: 100, carbs: 100, fat: 0, fiber: 0 },
  macroLabels: { protein: 'Prot.', carbs: 'Gluc.', fat: 'Lip.' },
  totalPrice: 61.6,
  budgetLabel: 'Budget',
  recipeCount: 5,
  recipesLabel: 'Recettes',
  footer: 'pied',
};

const callsStarting = (calls: string[], prefix: string): string[] =>
  calls.filter((call): boolean => call.startsWith(prefix));

describe('layout', () => {
  it('puts the donut under the header and the stat tiles under the donut', () => {
    expect(donutLayout()).toEqual({ centerX: 294, centerY: 474, radius: 180 });
    expect(statTilesY()).toBe(744);
  });
});

describe('drawHeader', () => {
  it('writes the wordmark, then the week', () => {
    const { ctx, calls } = recordingContext();

    drawHeader(ctx, palette, data);

    expect(calls).toEqual([
      'textAlign = left',
      'fillStyle = primary',
      'font = 600 28px "Instrument Sans", sans-serif',
      'fillText(LE MENU, 104, 146)',
      'fillStyle = text',
      'font = 400 60px "Instrument Serif", serif',
      'fillText(Semaine du 1 septembre, 104, 224)',
    ]);
  });
});

describe('drawDonut', () => {
  it('strokes the track, one arc per macro, then the kcal in the middle', () => {
    const { ctx, calls } = recordingContext();

    const layout = drawDonut(ctx, palette, data);

    expect(layout).toEqual(donutLayout());
    expect(calls.slice(0, 5)).toEqual([
      'lineCap = butt',
      'lineWidth = 44',
      'strokeStyle = border',
      'beginPath()',
      `arc(294, 474, 180, 0, ${Math.PI * 2})`,
    ]);
    expect(callsStarting(calls, 'strokeStyle = ')).toEqual([
      'strokeStyle = border',
      'strokeStyle = p',
      'strokeStyle = c',
      'strokeStyle = f',
    ]);
    expect(calls.slice(-8)).toEqual([
      'textAlign = center',
      'fillStyle = text',
      'font = 700 68px "Instrument Sans", sans-serif',
      'fillText(3100, 294, 490)',
      'fillStyle = dimmed',
      'font = 500 26px "Instrument Sans", sans-serif',
      'fillText(kcal, 294, 530)',
      'textAlign = left',
    ]);
  });
});

describe('drawMacroRows', () => {
  it('draws a dot, a label and a grams-and-share line per macro, 96 px apart', () => {
    const { ctx, calls } = recordingContext();

    drawMacroRows(ctx, palette, data, donutLayout());

    expect(callsStarting(calls, 'fillText(')).toEqual([
      'fillText(Prot., 584, 390)',
      'fillText(100 g · 50%, 584, 426)',
      'fillText(Gluc., 584, 486)',
      'fillText(100 g · 50%, 584, 522)',
      'fillText(Lip., 584, 582)',
      'fillText(0 g · 0%, 584, 618)',
    ]);
    expect(callsStarting(calls, 'arc(')).toEqual([
      `arc(556, 380, 12, 0, ${Math.PI * 2})`,
      `arc(556, 476, 12, 0, ${Math.PI * 2})`,
      `arc(556, 572, 12, 0, ${Math.PI * 2})`,
    ]);
  });
});

describe('drawStats', () => {
  it('draws the budget tile on the left and the recipe count on the right', () => {
    const { ctx, calls } = recordingContext();

    drawStats(ctx, palette, data);

    expect(callsStarting(calls, 'fillText(')).toEqual([
      'fillText(Budget, 132, 790)',
      'fillText(62 €, 132, 844)',
      'fillText(Recettes, 580, 790)',
      'fillText(5, 580, 844)',
    ]);
  });
});
