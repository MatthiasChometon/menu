import { CARD_MARGIN, CARD_PAD } from '../../../infrastructure/ui/canvas/constants';
import type { CardPalette } from '../../../infrastructure/ui/canvas/palette.type';
import type { MonthlyCardData } from '../types/monthly-card.type';
import { DISH_LINE_HEIGHT } from './constants';

export const drawDishes = (
  ctx: CanvasRenderingContext2D,
  palette: CardPalette,
  data: MonthlyCardData,
  startY: number,
): void => {
  if (data.dishNames.length === 0) return;

  const x = CARD_MARGIN + CARD_PAD;

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.textMuted;
  ctx.font = '500 24px "Instrument Sans", sans-serif';
  ctx.fillText(data.dishesLabel, x, startY);

  ctx.fillStyle = palette.text;
  ctx.font = '600 30px "Instrument Sans", sans-serif';
  data.dishNames.forEach((name, index): void => {
    ctx.fillText(`· ${name}`, x, startY + DISH_LINE_HEIGHT * (index + 1));
  });
};
