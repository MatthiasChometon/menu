import { CARD_MARGIN, CARD_PAD, CARD_WIDTH } from '../../../infrastructure/ui/canvas/constants';
import { roundedRectPath } from '../../../infrastructure/ui/canvas/draw';
import type { CardPalette } from '../../../infrastructure/ui/canvas/palette.type';
import { STAT_HEIGHT, STAT_INSET, STAT_RADIUS } from './constants';

export const drawStatRow = (
  ctx: CanvasRenderingContext2D,
  palette: CardPalette,
  y: number,
  label: string,
  value: string,
): void => {
  const x = CARD_MARGIN + CARD_PAD;
  const width = CARD_WIDTH - CARD_MARGIN * 2 - CARD_PAD * 2;

  roundedRectPath(ctx, x, y, width, STAT_HEIGHT, STAT_RADIUS);
  ctx.fillStyle = palette.canvas;
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.textMuted;
  ctx.font = '500 26px "Instrument Sans", sans-serif';
  ctx.fillText(label, x + STAT_INSET, y + 52);

  ctx.fillStyle = palette.text;
  ctx.font = '700 52px "Instrument Sans", sans-serif';
  ctx.fillText(value, x + STAT_INSET, y + 116);
};
