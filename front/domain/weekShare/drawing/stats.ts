import { CARD_MARGIN, CARD_PAD, CARD_WIDTH } from '../../../infrastructure/ui/canvas/constants';
import type { WeekShareData, WeekSharePalette } from '../types/share.type';
import { STAT_TILES_GAP } from './constants';
import { drawStatTile } from './stat-tile';

export const drawStats = (
  ctx: CanvasRenderingContext2D,
  palette: WeekSharePalette,
  data: WeekShareData,
): void => {
  const width = (CARD_WIDTH - CARD_MARGIN * 2 - CARD_PAD * 2 - STAT_TILES_GAP) / 2;
  const x1 = CARD_MARGIN + CARD_PAD;
  const x2 = x1 + width + STAT_TILES_GAP;

  drawStatTile(ctx, palette, x1, width, data.budgetLabel, `${Math.round(data.totalPrice)} €`);
  drawStatTile(ctx, palette, x2, width, data.recipesLabel, String(data.recipeCount));
};
