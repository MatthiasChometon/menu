// Fixed numbers and tables of the daily screen, by what they tune.

// When each slot's window opens. The recipe schedule the meals are written for
// (see menu.mealTime in the menu translation): from a slot's own start until
// the next one begins is when it counts as "now".
export const SLOT_START_MINUTES: Record<MealSlot, number> = {
  breakfast: 7 * 60,
  postWorkout: 10 * 60 + 30,
  lunch: 12 * 60 + 30,
  snack: 16 * 60 + 30,
  dinner: 20 * 60 + 30,
};

export const REMINDER_IDS: readonly ReminderId[] = ['creatine', 'water', 'vitaminD'];

export const REMINDER_ICON: Record<ReminderId, string> = {
  creatine: 'i-lucide-pill',
  water: 'i-lucide-glass-water',
  vitaminD: 'i-lucide-sun',
};

// A glass at 500 ml: seven of them (3.5 L) meets the daily target, eight
// (4 L) is the top of the range — see nutrition_muscu. Kept here rather than
// pulled from the profile: the target is the same for everybody, dietary
// water is not scaled the way food is.
export const GLASS_ML = 500;
export const TARGET_GLASSES = 7;
export const MAX_GLASSES = 8;
