import type { Kind } from './kind.type';

export type Manifest = { version?: number } & Partial<Record<Kind, Record<string, string>>>;
