import type { TestApp } from '../../testing/e2e-app';
import { graphqlDocument as document } from '../../testing/graphql-documents';
import { claimJob, queueJob, reportBug, requestImprovement } from './actions';
import { call } from './call';
import { ADMIN_EMAIL, PASSWORD, READER_EMAIL, SEED } from './constants';
import { seedCrowd } from './crowd';
import { weekOfIndex } from './inputs';
import { repeat } from './repeat';
import { seedReader } from './seed';
import type { World } from './world.type';

/** The whole world the budget tests run in: an admin, a reader with data, a paired browser. */
export const buildWorld = async (api: TestApp): Promise<World> => {
  await api.reset();
  const admin = await api.signUp(ADMIN_EMAIL, PASSWORD);
  const reader = await api.signUp(READER_EMAIL, PASSWORD);
  const base = { api, cookies: { reader, admin }, deviceToken: '' };

  await seedCrowd(api);
  const seeded = await seedReader(base);

  const paired = await call<{ pairGroceryDevice: { token: string } }>(
    base,
    'reader',
    document('pairGroceryDevice'),
    { label: 'Desktop' },
  );
  const world = { ...base, deviceToken: paired.pairGroceryDevice.token };

  await call(world, 'reader', document('saveGroceryPreference'), {
    i: { alertThresholdCents: 20_000 },
  });
  await call(world, 'reader', document('saveGrocerySlotWindows'), {
    i: {
      windows: [1, 2, 3, 4, 5].map((weekday): object => ({
        weekday,
        startMinute: 1080,
        endMinute: 1260,
      })),
    },
  });

  await repeat(SEED.jobs, async (): Promise<void> => {
    await queueJob(world);
  });
  const runningJob = await claimJob(world);

  let bugReport = '';
  let improvement = '';
  await repeat(SEED.reports, async (index): Promise<void> => {
    bugReport = await reportBug(world, index);
    improvement = await requestImprovement(world, index);
  });

  return {
    api,
    cookies: { reader, admin },
    deviceToken: world.deviceToken,
    ids: {
      food: seeded.foodIds[0] ?? '',
      recipe: seeded.recipeIds[0] ?? '',
      weight: seeded.weightId,
      member: seeded.memberId,
      runningJob,
      bugReport,
      improvement,
    },
    weekOf: weekOfIndex(0),
  };
};
