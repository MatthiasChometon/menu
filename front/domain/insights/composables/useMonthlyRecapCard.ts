import { CARD_HEIGHT, CARD_WIDTH } from '../../../infrastructure/ui/canvas/constants';
import { drawCardFooter, drawCardFrame } from '../../../infrastructure/ui/canvas/draw';
import { waitForFonts } from '../../../infrastructure/ui/canvas/fonts';
import { cardPalette } from '../../../infrastructure/ui/canvas/palette';
import { drawDishes } from '../drawing/dishes';
import { drawHeader } from '../drawing/header';
import { drawStats } from '../drawing/stats';
import type { MonthlyCardData } from '../types/monthly-card.type';

export const useMonthlyRecapCard = (): {
  draw: (canvas: HTMLCanvasElement, data: MonthlyCardData) => Promise<void>;
  downloadOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<void>;
  shareOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<boolean>;
  canShareFiles: () => boolean;
} => {
  const draw = async (canvas: HTMLCanvasElement, data: MonthlyCardData): Promise<void> => {
    canvas.width = CARD_WIDTH;
    canvas.height = CARD_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (ctx === null) return;

    await waitForFonts();

    const palette = cardPalette();
    drawCardFrame(ctx, palette);
    drawHeader(ctx, palette, data);
    const dishesY = drawStats(ctx, palette, data);
    drawDishes(ctx, palette, data, dishesY);
    drawCardFooter(ctx, palette, data.footer);
  };

  return { draw, ...useCardCanvas() };
};
