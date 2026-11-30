import {
  CARD_FOOTER_FONT,
  CARD_FOOTER_OFFSET_FROM_BOTTOM,
  CARD_FRAME_BORDER_WIDTH,
  CARD_FRAME_RADIUS,
  CARD_HEIGHT,
  CARD_MARGIN,
  CARD_WIDTH,
} from './constants';
import type { CardPalette } from './palette.type';

export const roundedRectPath = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
};

export const drawCardFrame = (ctx: CanvasRenderingContext2D, palette: CardPalette): void => {
  ctx.fillStyle = palette.canvas;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  roundedRectPath(
    ctx,
    CARD_MARGIN,
    CARD_MARGIN,
    CARD_WIDTH - CARD_MARGIN * 2,
    CARD_HEIGHT - CARD_MARGIN * 2,
    CARD_FRAME_RADIUS,
  );
  ctx.fillStyle = palette.surface;
  ctx.fill();
  ctx.lineWidth = CARD_FRAME_BORDER_WIDTH;
  ctx.strokeStyle = palette.border;
  ctx.stroke();
};

export const drawCardFooter = (
  ctx: CanvasRenderingContext2D,
  palette: CardPalette,
  footer: string,
): void => {
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.textDimmed;
  ctx.font = CARD_FOOTER_FONT;
  ctx.fillText(footer, CARD_WIDTH / 2, CARD_HEIGHT - CARD_MARGIN - CARD_FOOTER_OFFSET_FROM_BOTTOM);
  ctx.textAlign = 'left';
};
