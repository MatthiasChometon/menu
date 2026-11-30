import { and, eq, type SQL } from 'drizzle-orm';
import type { Database, DatabaseExecutor } from '../../../infrastructure/database/token';
import { GroceryJobStatus } from '../enum';
import { AlreadyClosed } from './errors';
import { groceryJob } from './schema';
import type { JobClosing, JobRecord } from './type';

export const closeWhileRunning = async (
  database: Database,
  ownedByDevice: SQL | undefined,
  closing: JobClosing,
  whenClosing: ((executor: DatabaseExecutor) => Promise<void>) | undefined,
): Promise<JobRecord | undefined> => {
  try {
    return await database.transaction(async (transaction): Promise<JobRecord> => {
      await whenClosing?.(transaction);
      const [closed] = await transaction
        .update(groceryJob)
        .set({
          status: closing.status,
          finishedAt: new Date(),
          productsCents: closing.productsCents ?? null,
          deliveryFeesCents: closing.deliveryFeesCents ?? null,
          shortOfMinimumCents: closing.shortOfMinimumCents ?? null,
        })
        .where(and(ownedByDevice, eq(groceryJob.status, GroceryJobStatus.RUNNING)))
        .returning();
      if (closed === undefined) {
        throw new AlreadyClosed();
      }

      return closed;
    });
  } catch (error) {
    if (error instanceof AlreadyClosed) {
      return undefined;
    }
    throw error;
  }
};
