import type { LocalizedText } from './localized.type';
import type { Macros } from './macros.type';
import type { Micros } from './micros.type';

export type Aisle = 'butcher' | 'dairy' | 'produce' | 'frozen' | 'grocery' | 'supplement';

export type Unit = 'g' | 'ml';

export type Food = Macros & {
  id: string;
  micros: Micros;
  name: LocalizedText;
  aisle: Aisle;
  icon: string;
  unit: Unit;
  pricePerKg: number;
  pieceWeight?: number;
  piece?: LocalizedText;
  pieceOne?: LocalizedText;
};

export type FoodQuantity = {
  food: Food;
  grams: number;
};
