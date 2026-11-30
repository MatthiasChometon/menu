import { CARD_MARGIN } from '../../../infrastructure/ui/canvas/constants';
import type { CardPalette } from '../../../infrastructure/ui/canvas/palette.type';
import type { MonthlyCardData } from '../types/monthly-card.type';
import { STAT_GAP, STAT_HEIGHT, STATS_TOP } from './constants';
import { drawStatRow } from './stat-row';

// Returns the y below the last row, where the dishes start.
export const drawStats = (
  ctx: CanvasRenderingContext2D,
  palette: CardPalette,
  data: MonthlyCardData,
): number => {
  const rows: [string, string][] = [
    [data.weightLabel, data.weightValue],
    [data.adherenceLabel, data.adherenceValue],
    [data.budgetLabel, data.budgetValue],
  ];

  let y = CARD_MARGIN + STATS_TOP;
  for (const [label, value] of rows) {
    drawStatRow(ctx, palette, y, label, value);
    y += STAT_HEIGHT + STAT_GAP;
  }

  return y;
};
