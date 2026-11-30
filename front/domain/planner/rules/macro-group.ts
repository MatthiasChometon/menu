import { KCAL_PER_GRAM, VEGETABLE_FOOD } from '../constants';

const isVegetable = (food: Food): boolean =>
  food.aisle === VEGETABLE_FOOD.aisle && food.kcal <= VEGETABLE_FOOD.maxKcal;

// Vegetables first: they would otherwise file under carbohydrate and be
// scaled with the rice, which is exactly the coupling this lever exists to
// break. Otherwise whichever macro carries most of the food's energy owns it,
// ties going to protein then fat — the levers matter in that order for a body
// being fed.
export const groupOf = (food: Food): MacroGroup => {
  if (isVegetable(food)) return 'vegetable';

  const energy = {
    protein: food.protein * KCAL_PER_GRAM.protein,
    fat: food.fat * KCAL_PER_GRAM.fat,
    carbs: food.carbs * KCAL_PER_GRAM.carbs,
  };

  if (energy.protein >= energy.fat && energy.protein >= energy.carbs) return 'protein';
  return energy.fat >= energy.carbs ? 'fat' : 'carbs';
};
