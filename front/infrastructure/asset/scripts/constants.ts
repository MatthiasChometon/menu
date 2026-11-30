import { join } from 'node:path';
import { ASSETS } from './paths';

export const COMFY_URL = 'http://127.0.0.1:8188';
export const IMAGES = join(ASSETS, 'images');
export const RECIPE_SIZE: [number, number] = [1024, 640];
export const FOOD_SIZE: [number, number] = [768, 768];
export const EQUIPMENT_SIZE: [number, number] = [768, 768];
export const WEBP_QUALITY = 82;
export const POLL_INTERVAL_MS = 1500;
export const IMAGE_TIMEOUT_MS = 300_000;
