import { existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import { postPrompt, waitForImage } from './comfy-client';
import { EQUIPMENT_SIZE, FOOD_SIZE, IMAGES, RECIPE_SIZE, WEBP_QUALITY } from './constants';
import type { ImageKind, Prompts } from './generate.type';
import { buildWorkflow, seedFor, type Workflow } from './workflow';

const saveWebp = async (raw: Buffer, destination: string): Promise<void> => {
  mkdirSync(dirname(destination), { recursive: true });
  await sharp(raw).webp({ quality: WEBP_QUALITY, effort: 6 }).toFile(destination);
};

const styleFor = (kind: ImageKind, prompts: Prompts): string =>
  kind === 'recipe'
    ? prompts.recipeStyle
    : kind === 'food'
      ? prompts.foodStyle
      : prompts.equipmentStyle;

const sizeFor = (kind: ImageKind): [number, number] =>
  kind === 'recipe' ? RECIPE_SIZE : kind === 'food' ? FOOD_SIZE : EQUIPMENT_SIZE;

export const generateOne = async (
  kind: ImageKind,
  id: string,
  subject: string,
  prompts: Prompts,
  template: Workflow,
  force: boolean,
): Promise<boolean> => {
  const destination = join(IMAGES, kind, `${id}.webp`);
  if (existsSync(destination) && !force) {
    console.log(`  = ${id} (deja la)`);
    return false;
  }

  const style = styleFor(kind, prompts);
  const size = sizeFor(kind);
  const workflow = buildWorkflow(
    template,
    style.replace('{subject}', subject),
    prompts.negative,
    size,
    seedFor(id, subject),
  );

  const started = Date.now();
  await saveWebp(await waitForImage(await postPrompt(workflow)), destination);
  const kb = Math.round(statSync(destination).size / 1024);
  console.log(`  + ${id} (${Math.round((Date.now() - started) / 1000)}s, ${kb} Ko)`);
  return true;
};
