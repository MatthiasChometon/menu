import { and, eq, sql } from 'drizzle-orm';
import { sqlStateOf, UNIQUE_VIOLATION } from '../../../infrastructure/database/sql-state';
import type { Database } from '../../../infrastructure/database/token';
import { GroceryJobStatus } from '../enum';
import { toJob } from './mapper';
import { GroceryJob } from './model';
import { groceryJob } from './schema';
import type { JobRecord } from './type';

// Two browsers of the same account may ask at the same moment, so the row is
// locked and skipped rather than read then written: without this both would
// walk away with the same run and fill the basket twice.
//
// The browser retries a claim whose answer it lost. Its key says which attempt
// that is: the run already taken under it is handed back, never a second one.
export const claimNextJob = async (
  database: Database,
  userId: string,
  deviceId: string,
  claimKey?: string,
): Promise<GroceryJob | undefined> => {
  const already = await claimedUnder(database, deviceId, claimKey);
  if (already !== undefined) {
    return toJob(already, []);
  }

  try {
    const [record] = await database
      .update(groceryJob)
      .set({
        status: GroceryJobStatus.RUNNING,
        deviceId,
        startedAt: new Date(),
        claimKey: claimKey ?? null,
      })
      .where(
        sql`${groceryJob.id} = (
            select ${groceryJob.id} from ${groceryJob}
            where ${groceryJob.userId} = ${userId} and ${groceryJob.status} = ${GroceryJobStatus.PENDING}
            order by ${groceryJob.createdAt}, ${groceryJob.id}
            limit 1
            for update skip locked
          )`,
      )
      .returning();

    return record === undefined ? undefined : toJob(record, []);
  } catch (error) {
    return claimedBeforeUs(database, error, deviceId, claimKey);
  }
};

// A retry that overlaps its still-running original: the original has taken
// a run under this key but not committed yet, so the check above saw nothing,
// the row it locked was skipped, and the key then met the unique constraint.
// That means the run is the original's; hand it back instead of failing.
const claimedBeforeUs = async (
  database: Database,
  error: unknown,
  deviceId: string,
  claimKey: string | undefined,
): Promise<GroceryJob> => {
  const already =
    sqlStateOf(error) === UNIQUE_VIOLATION
      ? await claimedUnder(database, deviceId, claimKey)
      : undefined;
  if (already === undefined) {
    throw error;
  }

  return toJob(already, []);
};

const claimedUnder = async (
  database: Database,
  deviceId: string,
  claimKey: string | undefined,
): Promise<JobRecord | undefined> => {
  if (claimKey === undefined) {
    return undefined;
  }

  const [record] = await database
    .select()
    .from(groceryJob)
    .where(and(eq(groceryJob.deviceId, deviceId), eq(groceryJob.claimKey, claimKey)));

  return record;
};
