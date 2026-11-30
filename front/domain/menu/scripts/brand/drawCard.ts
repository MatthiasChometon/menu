import { createCanvas, type SKRSContext2D } from '@napi-rs/canvas';
import sharp from 'sharp';
import { drawPlate } from './drawPlate';
import {
  HEIGHT,
  LEAD_COLOUR,
  SUPERSAMPLE,
  TAGLINE_COLOUR,
  TITLE_COLOUR,
  WIDTH,
} from './og.constants';
import { family } from './ogFamily';
import { PLATE_PALETTE } from './plate';
import { wrap } from './wrapText';

const drawBackground = (ctx: SKRSContext2D, width: number, height: number): void => {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, PLATE_PALETTE.top);
  gradient.addColorStop(1, PLATE_PALETTE.bottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
};

// The plate, off to the right and overflowing: a background motif, not an
// illustration competing with the title. Returns the left edge the text must stay clear of.
const drawPlateMotif = (ctx: SKRSContext2D, width: number, height: number): number => {
  const diameter = height * 0.92;
  const left = width - diameter * 0.62;
  drawPlate(ctx, {
    centerX: left + diameter / 2,
    centerY: height / 2,
    plateRadius: diameter / 2,
    wedgeRadius: diameter * 0.34,
    holeRadius: diameter * 0.16,
  });
  return left;
};

const drawText = (
  ctx: SKRSContext2D,
  text: { brand: string; tagline: string; lead: string },
  left: number,
): void => {
  const titleSize = 84 * SUPERSAMPLE;
  const taglineSize = 40 * SUPERSAMPLE;
  const leadSize = 32 * SUPERSAMPLE;
  const margin = 72 * SUPERSAMPLE;
  const textWidth = left - margin * 1.6;
  const measureWith =
    (font: string): ((line: string) => number) =>
    (line): number => {
      ctx.font = font;
      return ctx.measureText(line).width;
    };

  let y = margin + 40 * SUPERSAMPLE;
  ctx.fillStyle = TITLE_COLOUR;
  const titleFont = `${titleSize}px "${family('serif')}"`;
  for (const line of wrap(text.brand, textWidth, measureWith(titleFont))) {
    ctx.font = titleFont;
    ctx.fillText(line, margin, y);
    y += titleSize * 1.15;
  }

  y += 12 * SUPERSAMPLE;
  ctx.font = `${taglineSize}px "${family('sans')}"`;
  ctx.fillStyle = TAGLINE_COLOUR;
  ctx.fillText(text.tagline, margin, y);
  y += taglineSize * 1.9;

  const leadFont = `${leadSize}px "${family('sans')}"`;
  ctx.fillStyle = LEAD_COLOUR;
  for (const line of wrap(text.lead, textWidth, measureWith(leadFont))) {
    ctx.font = leadFont;
    ctx.fillText(line, margin, y);
    y += leadSize * 1.35;
  }
};

export const drawCard = async (brand: string, tagline: string, lead: string): Promise<Buffer> => {
  const width = WIDTH * SUPERSAMPLE;
  const height = HEIGHT * SUPERSAMPLE;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'top';

  drawBackground(ctx, width, height);
  const left = drawPlateMotif(ctx, width, height);
  drawText(ctx, { brand, tagline, lead }, left);

  return sharp(canvas.toBuffer('image/png'))
    .resize(WIDTH, HEIGHT, { kernel: 'lanczos3' })
    .png()
    .toBuffer();
};
