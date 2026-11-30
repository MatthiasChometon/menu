export const selectTasksByStatus = (
  tasks: BatchTask[],
  statusOf: (recipeId: string) => DishStatus,
  status: DishStatus,
): BatchTask[] => tasks.filter((task): boolean => statusOf(task.recipe.id) === status);

export const progressesOfTasks = (
  tasks: BatchTask[],
  progressById: Map<string, DishProgress>,
): DishProgress[] =>
  tasks
    .map((task): DishProgress | undefined => progressById.get(task.recipe.id))
    .filter((progress): progress is DishProgress => progress !== undefined);

export const indexProgressById = (progresses: DishProgress[]): Map<string, DishProgress> =>
  new Map(progresses.map((progress): [string, DishProgress] => [progress.recipe.id, progress]));

export const sumTaskMinutes = (tasks: BatchTask[]): number =>
  tasks.reduce((total, task): number => total + task.minutes, 0);
