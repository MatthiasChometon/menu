import type { Prompts, Selection, Target } from './generate.type';

const isKindWanted = (kind: Target[0], selection: Selection): boolean =>
  selection.all ||
  selection.only !== undefined ||
  (kind === 'recipe' ? selection.recipes : kind === 'food' ? selection.foods : selection.equipment);

export const selectTargets = (prompts: Prompts, selection: Selection): Target[] => {
  const wanted = selection.only ? new Set(selection.only.split(',')) : undefined;
  const targets: Target[] = [];
  for (const [kind, key] of [
    ['recipe', 'recipes'],
    ['food', 'foods'],
    ['equipment', 'equipment'],
  ] as const) {
    if (!isKindWanted(kind, selection)) continue;
    for (const [id, subject] of Object.entries(prompts[key])) {
      if (wanted === undefined || wanted.has(id)) targets.push([kind, id, subject]);
    }
  }
  return targets;
};
