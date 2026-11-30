import { REMINDER_IDS } from '../constants';

export type ReminderRecords = Record<string, ReminderId[]>;

export const isDayComplete = (records: ReminderRecords, dateKey: string): boolean =>
  REMINDER_IDS.every((id): boolean => (records[dateKey] ?? []).includes(id));

// Counts backward from today, or from yesterday when today is not finished
// yet — an unfinished today must not erase a streak already earned — until a
// day breaks the chain. Days are Paris 'YYYY-MM-DD' strings, so stepping back a
// day never meets a daylight-saving hour.
export const streakEndingAt = (records: ReminderRecords, todayKey: string): number => {
  let cursor = isDayComplete(records, todayKey) ? todayKey : shiftedBy(todayKey, -1);

  let streak = 0;
  while (isDayComplete(records, cursor)) {
    streak += 1;
    cursor = shiftedBy(cursor, -1);
  }

  return streak;
};
