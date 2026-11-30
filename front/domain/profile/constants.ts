// The questions of the profile wizard, in the order they are asked, and the
// values its pickers offer.

export const PROFILE_STEPS = [
  'goal',
  'sex',
  'body',
  'dailyActivity',
  'training',
  'starch',
  'appetite',
  'summary',
] as const;

export const FIRST_PROFILE_STEP = 'goal';

// Days a week someone can train, from rest to every day.
export const TRAINING_DAY_CHOICES: number[] = [0, 1, 2, 3, 4, 5, 6, 7];

// The same ceiling the API enforces. Repeated here so the button disappears
// before somebody fills a form they are not allowed to save, not to be the
// thing that stops them: the server refuses regardless.
export const MAX_HOUSEHOLD_MEMBERS = 12;
