import { energyOf } from '../rules/energy';
import type { DonutLayout, WeekShareData, WeekSharePalette } from '../types/share.type';
import { DONUT_LINE_WIDTH, ENERGY_KEYS } from './constants';
import { donutLayout } from './layout';

export const drawDonut = (
  ctx: CanvasRenderingContext2D,
  palette: WeekSharePalette,
  data: WeekShareData,
): DonutLayout => {
  const layout = donutLayout();
  const energy = energyOf(data.avgMacros);

  ctx.lineCap = 'butt';
  ctx.lineWidth = DONUT_LINE_WIDTH;
  ctx.strokeStyle = palette.border;
  ctx.beginPath();
  ctx.arc(layout.centerX, layout.centerY, layout.radius, 0, Math.PI * 2);
  ctx.stroke();

  let start = -Math.PI / 2;
  for (const key of ENERGY_KEYS) {
    const end = start + (energy[key] / energy.total) * Math.PI * 2;
    ctx.strokeStyle = palette.energy[key];
    ctx.beginPath();
    ctx.arc(layout.centerX, layout.centerY, layout.radius, start, end);
    ctx.stroke();
    start = end;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.text;
  ctx.font = '700 68px "Instrument Sans", sans-serif';
  ctx.fillText(String(Math.round(data.avgKcal)), layout.centerX, layout.centerY + 16);
  ctx.fillStyle = palette.textDimmed;
  ctx.font = '500 26px "Instrument Sans", sans-serif';
  ctx.fillText(data.kcalUnitLabel, layout.centerX, layout.centerY + 56);
  ctx.textAlign = 'left';

  return layout;
};
