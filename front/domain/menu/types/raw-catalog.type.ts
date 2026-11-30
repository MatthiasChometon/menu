import type { LocalizedSteps, LocalizedText } from './localized.type';
import type { Macros } from './macros.type';
import type { Micros } from './micros.type';

export type RawFood = Macros & {
  name: LocalizedText;
  aisle: string;
  icon: string;
  unit?: string;
  pricePerKg: number;
  pieceWeight?: number;
  piece?: LocalizedText;
  pieceOne?: LocalizedText;
  micros?: Partial<Micros>;
};

export type RawRecipe = {
  slot: string;
  name: LocalizedText;
  prepMinutes: number;
  batch: boolean;
  ingredients: Record<string, number>;
  seasonings?: string[];
  // Absent from the browser catalogue: each recipe's steps load with its own page.
  steps?: LocalizedSteps;
};

export type RawSeasoning = {
  name: LocalizedText;
  icon: string;
  fresh?: boolean;
  amount?: LocalizedText;
};
