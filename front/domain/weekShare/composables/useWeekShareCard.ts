import { CARD_HEIGHT, CARD_WIDTH } from '../../../infrastructure/ui/canvas/constants';
import { drawCardFooter, drawCardFrame } from '../../../infrastructure/ui/canvas/draw';
import { waitForFonts } from '../../../infrastructure/ui/canvas/fonts';
import { drawDonut } from '../drawing/donut';
import { drawHeader } from '../drawing/header';
import { drawMacroRows } from '../drawing/macro-rows';
import { weekSharePalette } from '../drawing/palette';
import { drawStats } from '../drawing/stats';
import type { WeekShareData } from '../types/share.type';

export const useWeekShareCard = (): {
  draw: (canvas: HTMLCanvasElement, data: WeekShareData) => Promise<void>;
  downloadOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<void>;
  shareOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<boolean>;
  canShareFiles: () => boolean;
} => {
  const draw = async (canvas: HTMLCanvasElement, data: WeekShareData): Promise<void> => {
    canvas.width = CARD_WIDTH;
    canvas.height = CARD_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (ctx === null) return;

    await waitForFonts();

    const palette = weekSharePalette();
    drawCardFrame(ctx, palette);
    drawHeader(ctx, palette, data);
    const donut = drawDonut(ctx, palette, data);
    drawMacroRows(ctx, palette, data, donut);
    drawStats(ctx, palette, data);
    drawCardFooter(ctx, palette, data.footer);
  };

  return { draw, ...useCardCanvas() };
};
