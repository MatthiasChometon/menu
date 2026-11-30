import { PLANNER_RULES } from '../constants';
import { sliceMeals } from '../rules/meal-slices';
import { verdictsOf } from '../rules/verdicts';
import type { PlannerDayState } from './usePlannerDayState';

export type PlannerMeals = {
  targets: ComputedRef<Macros>;
  tolerance: ComputedRef<MacroTolerance>;
  /** A day as the solver would make it, from the plan or from slots tried out. */
  buildDay: (key: DayKey, override?: Partial<Record<MealSlot, string>>) => PlannedDay;
  days: ComputedRef<PlannedDay[]>;
  isComplete: ComputedRef<boolean>;
  isValid: ComputedRef<boolean>;
};

// What the solver makes of each day of the plan, against the reader targets.
export const usePlannerMeals = ({ plan, windowDays }: PlannerDayState): PlannerMeals => {
  const { dayOrder, mealOrder, latestMenu } = useMenu();
  const { recipeOf } = useRecipes();
  const { quantitiesOf } = useRecipeQuantities();
  const { macrosOfQuantities } = useNutrition();
  const { solve } = useMacroSolver();
  const { profile } = useProfile();

  // A signed-in reader plans against their own targets; otherwise the week is
  // planned against the reference the menus are written to.
  const targets = computed((): Macros => {
    const mine = profile.value?.targets;
    if (mine !== undefined) return mine;

    return latestMenu?.targets ?? { kcal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 };
  });

  const tolerance = computed(
    (): MacroTolerance => latestMenu?.tolerancePct ?? PLANNER_RULES.defaultTolerance,
  );

  const buildDay = (key: DayKey, override?: Partial<Record<MealSlot, string>>): PlannedDay => {
    const slots = override ?? plan.value.days[key] ?? {};
    const picked = mealOrder
      .map((slot): { slot: MealSlot; recipe: Recipe } | undefined => {
        const recipeId = slots[slot];
        const recipe = recipeId === undefined ? undefined : recipeOf(recipeId);
        return recipe === undefined ? undefined : { slot, recipe };
      })
      .filter((entry): entry is { slot: MealSlot; recipe: Recipe } => entry !== undefined);

    if (picked.length === 0) {
      return {
        key,
        meals: [],
        macros: macrosOfQuantities([]),
        verdicts: verdictsOf(macrosOfQuantities([]), targets.value, tolerance.value),
        isValid: false,
        isImpossible: false,
      };
    }

    // Solved across the whole day rather than meal by meal: the targets are
    // daily, and a breakfast is only too small relative to what follows it.
    const perMeal = picked.map((entry): FoodQuantity[] => quantitiesOf(entry.recipe));
    const { quantities, macros, clamped } = solve(perMeal.flat(), targets.value);

    const slices = sliceMeals(
      quantities,
      perMeal.map((meal): number => meal.length),
    );
    const meals = picked.map((entry, index): PlannedMeal => ({
      slot: entry.slot,
      recipe: entry.recipe,
      quantities: slices[index] ?? [],
      macros: macrosOfQuantities(slices[index] ?? []),
    }));

    const verdicts = verdictsOf(macros, targets.value, tolerance.value);

    return {
      key,
      meals,
      macros,
      verdicts,
      isValid: verdicts.every((verdict): boolean => verdict.isWithinTolerance),
      isImpossible: clamped,
    };
  };

  // One computed per day, built once. Each reads only its own slice of the plan,
  // so a pick on Monday leaves Tuesday solver result cached.
  const dayComputeds = new Map<DayKey, ComputedRef<PlannedDay>>(
    dayOrder.map((key): [DayKey, ComputedRef<PlannedDay>] => [
      key,
      computed((): PlannedDay => buildDay(key)),
    ]),
  );

  const days = computed((): PlannedDay[] =>
    windowDays.value.map((key): PlannedDay => dayComputeds.get(key)?.value ?? buildDay(key)),
  );

  return {
    targets,
    tolerance,
    buildDay,
    days,
    isComplete: computed((): boolean =>
      days.value.every((day): boolean => day.meals.length === mealOrder.length),
    ),
    isValid: computed((): boolean => days.value.every((day): boolean => day.isValid)),
  };
};
