import { describe, expect, it } from 'vitest';
import {
  indexProgressById,
  progressesOfTasks,
  selectTasksByStatus,
  sumTaskMinutes,
} from './batch-progress';

const task = (id: string, minutes: number): BatchTask =>
  ({ recipe: { id }, servings: 1, quantities: [], minutes }) as unknown as BatchTask;

const progress = (id: string, status: DishStatus): DishProgress =>
  ({ recipe: { id }, status, servings: 1, left: 0 }) as unknown as DishProgress;

describe('selectTasksByStatus', () => {
  it('keeps the tasks whose dish has that status', () => {
    const statuses: Record<string, DishStatus> = { a: 'todo', b: 'done', c: 'todo' };
    const tasks = [task('a', 10), task('b', 20), task('c', 30)];

    const result = selectTasksByStatus(tasks, (id): DishStatus => statuses[id] ?? 'todo', 'todo');

    expect(result.map((item): string => item.recipe.id)).toEqual(['a', 'c']);
  });
});

describe('progressesOfTasks', () => {
  it('follows the order of the tasks and drops dishes without progress', () => {
    const byId = indexProgressById([progress('b', 'done'), progress('a', 'done')]);

    const result = progressesOfTasks([task('a', 1), task('x', 1), task('b', 1)], byId);

    expect(result.map((item): string => item.recipe.id)).toEqual(['a', 'b']);
  });
});

describe('sumTaskMinutes', () => {
  it('adds up the minutes of the tasks', () => {
    expect(sumTaskMinutes([task('a', 10), task('b', 25)])).toBe(35);
    expect(sumTaskMinutes([])).toBe(0);
  });
});
