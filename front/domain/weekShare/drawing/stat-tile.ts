import { roundedRectPath } from '../../../infrastructure/ui/canvas/draw';
import type { WeekSharePalette } from '../types/share.type';
import { STAT_TILE_HEIGHT, STAT_TILE_INSET, STAT_TILE_RADIUS } from './constants';
import { statTilesY } from './layout';

export const drawStatTile = (
  ctx: CanvasRenderingContext2D,
  palette: WeekSharePalette,
  x: number,
  width: number,
  label: string,
  value: string,
): void => {
  const y = statTilesY();

  roundedRectPath(ctx, x, y, width, STAT_TILE_HEIGHT, STAT_TILE_RADIUS);
  ctx.fillStyle = palette.canvas;
  ctx.fill();

  ctx.fillStyle = palette.textMuted;
  ctx.font = '500 24px "Instrument Sans", sans-serif';
  ctx.fillText(label, x + STAT_TILE_INSET, y + 46);

  ctx.fillStyle = palette.text;
  ctx.font = '700 44px "Instrument Sans", sans-serif';
  ctx.fillText(value, x + STAT_TILE_INSET, y + 100);
};
