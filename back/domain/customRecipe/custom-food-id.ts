import { CUSTOM_FOOD_ID } from './constants';

export const isCustomFoodId = (foodId: string): boolean => CUSTOM_FOOD_ID.test(foodId);
