import { CARD_MARGIN, CARD_PAD } from '../../../infrastructure/ui/canvas/constants';
import type { DonutLayout } from '../types/share.type';
import {
  DONUT_CENTER_X_OFFSET,
  DONUT_CENTER_Y_OFFSET,
  DONUT_RADIUS,
  STAT_TILES_GAP_FROM_DONUT,
} from './constants';

export const donutLayout = (): DonutLayout => ({
  centerX: CARD_MARGIN + CARD_PAD + DONUT_CENTER_X_OFFSET,
  centerY: CARD_MARGIN + 168 + DONUT_CENTER_Y_OFFSET,
  radius: DONUT_RADIUS,
});

export const statTilesY = (): number =>
  donutLayout().centerY + donutLayout().radius + STAT_TILES_GAP_FROM_DONUT;
