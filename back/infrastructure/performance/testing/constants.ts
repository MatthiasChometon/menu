/** What a person who has used the app for months holds: far from an empty database. */
export const SEED = {
  weights: 120,
  foods: 150,
  recipes: 100,
  weekPlans: 26,
  members: 8,
  jobs: 10,
  reports: 40,
} as const;

/** The other accounts of the site: the reader's rows are a small share of each table. */
export const CROWD = { accounts: 300, weights: 10, foods: 6, recipes: 4 } as const;

export const PASSWORD = 'a-long-enough-password';
// The one administrator of the suite (see vitest.config.e2e.mts): a second one would double the
// announcements the bug-report tests hold back.
export const ADMIN_EMAIL = 'admin@example.com';
export const READER_EMAIL = 'someone-else@example.com';

export const MEASUREMENTS = {
  sex: 'MALE',
  age: 30,
  heightCm: 180,
  weightKg: 80,
  dailyActivity: 'SEATED',
  trainingDaysPerWeek: 4,
  trainingType: 'STRENGTH',
  starchQuality: 'MIXED',
  appetite: 'AVERAGE',
  goal: 'GAIN_MUSCLE',
} as const;

export const CONTEXT = {
  page: '/week',
  userAgent: 'budget-test',
  viewport: '390x844',
  locale: 'en',
} as const;
