import { CARD_MARGIN, CARD_PAD } from '../../../infrastructure/ui/canvas/constants';
import type { CardPalette } from '../../../infrastructure/ui/canvas/palette.type';
import type { MonthlyCardData } from '../types/monthly-card.type';

export const drawHeader = (
  ctx: CanvasRenderingContext2D,
  palette: CardPalette,
  data: MonthlyCardData,
): void => {
  ctx.textAlign = 'left';

  ctx.fillStyle = palette.primary;
  ctx.font = '600 28px "Instrument Sans", sans-serif';
  ctx.fillText(data.wordmark, CARD_MARGIN + CARD_PAD, CARD_MARGIN + 90);

  ctx.fillStyle = palette.text;
  ctx.font = '400 56px "Instrument Serif", serif';
  ctx.fillText(data.title, CARD_MARGIN + CARD_PAD, CARD_MARGIN + 160);
};
