import { MAX_GLASSES, REMINDER_IDS } from '../constants';

export const isReminderId = (value: unknown): value is ReminderId =>
  REMINDER_IDS.some((id): boolean => id === value);

export const isGlassCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= MAX_GLASSES;
