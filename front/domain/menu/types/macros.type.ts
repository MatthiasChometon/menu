export type Macros = {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber: number;
};

export type MacroTolerance = Partial<Record<keyof Macros, number>> & { default: number };

export type Verdict = 'ok' | 'low' | 'high';
