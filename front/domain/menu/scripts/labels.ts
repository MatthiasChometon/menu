import type { Aisle } from '../types/food.type';
import type { Macros, Verdict } from '../types/macros.type';

export const LABELS: Record<keyof Macros, string> = {
  kcal: 'kcal',
  protein: 'Prot',
  fat: 'Lip',
  carbs: 'Gluc',
  fiber: 'Fibres',
};

export const VERDICTS: Record<Verdict, string> = { ok: 'OK', low: 'BAS', high: 'HAUT' };

export const AISLE_LABELS: Record<Aisle, string> = {
  butcher: 'Boucherie et poissonnerie',
  dairy: 'Cremerie',
  produce: 'Fruits et legumes',
  frozen: 'Surgeles',
  grocery: 'Epicerie',
  supplement: 'Complements',
};

export const RULE = '='.repeat(78);
