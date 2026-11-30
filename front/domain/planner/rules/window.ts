import { WEEKDAYS, WINDOW } from '../constants';

/** A length held to what a window can span: never fewer than the minimum, never
 *  more than seven, past which a weekday would repeat. */
export const clampLength = (length: number): number =>
  Math.max(WINDOW.minLength, Math.min(WINDOW.maxLength, length));

/** The windows open to composing: the one starting today, then the ones a week,
 *  two weeks… ahead. All start on the same weekday as today, so the rotation of
 *  their days is the same. */
export const weeksFrom = (day: Date): string[] =>
  Array.from({ length: WINDOW.weeksAhead + 1 }, (_, offset): string => startOf(day, offset));

/** The window to open on: the one starting today, unless it is already composed,
 *  in which case the next. Composing is nearly always done ahead, but a fridge
 *  that is empty today beats one stocked for a week away. */
export const weekToCompose = (day: Date, plannedWeeks: string[]): string => {
  const current = startOf(day);

  return plannedWeeks.includes(current) ? startOf(day, 1) : current;
};

const weekdayAt = (index: number): DayKey => {
  const weekday = WEEKDAYS[index % 7];
  // Unreachable for a non-negative index; a silent fallback to Monday would
  // hide a bad one as a plausible wrong day.
  if (weekday === undefined) throw new RangeError(`No weekday at index ${index}`);

  return weekday;
};

/** The weekday keys a window covers, in order from the day it starts. A window
 *  beginning on a Friday reads Friday, Saturday, Sunday, Monday… so day zero is
 *  the day it actually begins. Kept to whole weekdays, one each, which is why the
 *  length never exceeds seven. */
export const daysFrom = (weekOf: string, length: number = WINDOW.defaultLength): DayKey[] => {
  const startIndex = new Date(utcMidnightOf(weekOf)).getUTCDay();
  const span = clampLength(length);

  return Array.from({ length: span }, (_, offset): DayKey => weekdayAt(startIndex + offset));
};
