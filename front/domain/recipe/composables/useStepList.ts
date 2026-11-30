import { progressOf, shortTextOf, timerLabelOf, toggled, withAdded } from '../rules/step-list';
import type { StepListState } from '../types/step-list.type';

// What the step list knows besides drawing: the steps ticked off, the timers
// armed from a step, and the amount an ingredient mention shows.
export const useStepList = (
  steps: () => string[],
  quantities: () => FoodQuantity[],
  recipeName: () => string | undefined,
): StepListState => {
  const { plainTextOf } = useRecipeSteps();
  const { minutesOf } = useStepDuration();
  const { quantityLabel } = useFoodFormat();
  const { add: addTimer } = useTimers();

  const doneSteps = ref(new Set<number>());
  const armedSteps = ref(new Set<number>());

  // Looked up per mention rather than passed down: the same ingredient can appear
  // in several steps, and the amount always follows the portion currently chosen.
  const byFood = computed(
    (): Map<string, FoodQuantity> =>
      new Map(quantities().map((quantity): [string, FoodQuantity] => [quantity.food.id, quantity])),
  );

  // Parenthesised here rather than in the template: the brackets are punctuation,
  // not translatable copy, and the linter rightly refuses raw text in the markup.
  const amountOf = (foodId: string): string | undefined => {
    const quantity = byFood.value.get(foodId);
    return quantity === undefined ? undefined : `(${quantityLabel(quantity.food, quantity.grams)})`;
  };

  const isArmed = (index: number): boolean => armedSteps.value.has(index);

  const armTimer = (index: number, step: string): void => {
    const minutes = minutesOf(step);
    if (minutes === undefined || isArmed(index)) return;

    addTimer(timerLabelOf(shortTextOf(plainTextOf(step)), recipeName()), minutes);
    armedSteps.value = withAdded(armedSteps.value, index);
  };

  const isDone = (index: number): boolean => doneSteps.value.has(index);

  const allDone = computed(
    (): boolean => steps().length > 0 && doneSteps.value.size === steps().length,
  );

  const progress = computed((): number => progressOf(doneSteps.value.size, steps().length));

  const toggleStep = (index: number): void => {
    doneSteps.value = toggled(doneSteps.value, index);
  };

  const resetSteps = (): void => {
    doneSteps.value = new Set();
  };

  return {
    doneSteps,
    allDone,
    progress,
    amountOf,
    isDone,
    isArmed,
    toggleStep,
    resetSteps,
    armTimer,
  };
};
