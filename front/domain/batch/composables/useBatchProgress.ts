import {
  indexProgressById,
  progressesOfTasks,
  selectTasksByStatus,
  sumTaskMinutes,
} from '../rules/batch-progress';

// Where the week's cooking session stands: what is left to cook, what is in the
// fridge, what was set aside, and how long the rest will take.
export const useBatchProgress = (
  week: Ref<string>,
  menu: ComputedRef<Menu | undefined>,
  plan: ComputedRef<BatchPlan | undefined>,
): {
  toCook: ComputedRef<BatchTask[]>;
  cooked: ComputedRef<DishProgress[]>;
  setAside: ComputedRef<DishProgress[]>;
  minutesLeft: ComputedRef<number>;
  hasProgress: ComputedRef<boolean>;
  setStatus: (recipeId: string, status: DishStatus) => void;
  reset: () => void;
} => {
  const { statusOf, setStatus, progressOf, reset } = useCookingLog(week);

  const progressById = computed((): Map<string, DishProgress> =>
    indexProgressById(menu.value === undefined ? [] : progressOf(menu.value)),
  );

  const tasksWith = (status: DishStatus): BatchTask[] =>
    selectTasksByStatus(plan.value?.tasks ?? [], statusOf, status);

  const toCook = computed((): BatchTask[] => tasksWith('todo'));
  const cooked = computed((): DishProgress[] =>
    progressesOfTasks(tasksWith('done'), progressById.value),
  );
  const setAside = computed((): DishProgress[] =>
    progressesOfTasks(tasksWith('skipped'), progressById.value),
  );

  // Only what is still to cook: a session that is half done should show the time
  // left, not the time it would have taken from scratch.
  const minutesLeft = computed((): number => sumTaskMinutes(toCook.value));

  const hasProgress = computed((): boolean => cooked.value.length > 0 || setAside.value.length > 0);

  return { toCook, cooked, setAside, minutesLeft, hasProgress, setStatus, reset };
};
