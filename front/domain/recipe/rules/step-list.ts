import { SHORT_LABEL_LENGTH } from '../constants/step-list';

// The first words of a step, cut for a timer card.
export const shortTextOf = (plainText: string): string => {
  const text = plainText.trim();
  return text.length > SHORT_LABEL_LENGTH
    ? `${text.slice(0, SHORT_LABEL_LENGTH).trimEnd()}…`
    : text;
};

// Names the timer a step arms, so the timer board reads "Riz · cuire…" rather
// than one anonymous countdown among several.
export const timerLabelOf = (shortText: string, recipeName: string | undefined): string =>
  recipeName === undefined ? shortText : `${recipeName} · ${shortText}`;

// How far along the steps are, as the width of the bar in percent.
export const progressOf = (doneCount: number, total: number): number =>
  total === 0 ? 0 : (doneCount / total) * 100;

// The set with `index` flipped in or out, the original left alone.
export const toggled = (set: Set<number>, index: number): Set<number> => {
  const next = new Set(set);
  if (next.has(index)) next.delete(index);
  else next.add(index);
  return next;
};

export const withAdded = (set: Set<number>, index: number): Set<number> => new Set(set).add(index);
