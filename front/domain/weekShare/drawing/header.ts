import { CARD_MARGIN, CARD_PAD } from '../../../infrastructure/ui/canvas/constants';
import type { WeekShareData, WeekSharePalette } from '../types/share.type';

export const drawHeader = (
  ctx: CanvasRenderingContext2D,
  palette: WeekSharePalette,
  data: WeekShareData,
): void => {
  ctx.textAlign = 'left';

  ctx.fillStyle = palette.primary;
  ctx.font = '600 28px "Instrument Sans", sans-serif';
  ctx.fillText(data.wordmark, CARD_MARGIN + CARD_PAD, CARD_MARGIN + 90);

  ctx.fillStyle = palette.text;
  ctx.font = '400 60px "Instrument Serif", serif';
  ctx.fillText(data.weekLabel, CARD_MARGIN + CARD_PAD, CARD_MARGIN + 168);
};
