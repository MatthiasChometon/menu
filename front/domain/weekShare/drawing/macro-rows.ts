import { energyOf } from '../rules/energy';
import type { DonutLayout, EnergyKey, WeekShareData, WeekSharePalette } from '../types/share.type';
import { ENERGY_KEYS, MACRO_ROW_HEIGHT, MACRO_ROWS_GAP_FROM_DONUT } from './constants';

export const drawMacroRows = (
  ctx: CanvasRenderingContext2D,
  palette: WeekSharePalette,
  data: WeekShareData,
  donut: DonutLayout,
): void => {
  const startX = donut.centerX + donut.radius + MACRO_ROWS_GAP_FROM_DONUT;
  const grams: Record<EnergyKey, number> = {
    protein: data.avgMacros.protein,
    carbs: data.avgMacros.carbs,
    fat: data.avgMacros.fat,
  };
  const energy = energyOf(data.avgMacros);

  let y = donut.centerY - 84;
  for (const key of ENERGY_KEYS) {
    const share = Math.round((energy[key] / energy.total) * 100);

    ctx.fillStyle = palette.energy[key];
    ctx.beginPath();
    ctx.arc(startX + 12, y - 10, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette.text;
    ctx.font = '600 32px "Instrument Sans", sans-serif';
    ctx.fillText(data.macroLabels[key], startX + 40, y);

    ctx.fillStyle = palette.textMuted;
    ctx.font = '400 28px "Instrument Sans", sans-serif';
    ctx.fillText(`${Math.round(grams[key])} g · ${share}%`, startX + 40, y + 36);

    y += MACRO_ROW_HEIGHT;
  }
};
