export type MicroKey =
  'iron' | 'zinc' | 'magnesium' | 'calcium' | 'potassium' | 'vitaminC' | 'vitaminD' | 'omega3';

export type Micros = Record<MicroKey, number>;

export type MicroHighlight = {
  key: MicroKey;
  amount: number;
  unit: string;
  percentOfTarget: number;
};
