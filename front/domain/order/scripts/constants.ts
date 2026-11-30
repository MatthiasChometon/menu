import { join } from 'node:path';
import { CONTENT } from '../../../infrastructure/asset/scripts/paths';

export const ORDERS = join(CONTENT, 'orders.json');
export const PANTRY = join(CONTENT, 'pantry.json');
export const DEFAULT_STORE = 'e-leclerc-lyon-9eme';
