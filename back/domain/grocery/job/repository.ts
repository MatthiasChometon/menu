import { Inject, Injectable } from '@nestjs/common';
import { and, desc, eq } from 'drizzle-orm';
import { insertedRow } from '../../../infrastructure/database/rows';
import {
  DATABASE,
  type Database,
  type DatabaseExecutor,
} from '../../../infrastructure/database/token';
import { basketRowsOf } from '../basket/rows';
import { groceryBasketLine } from '../basket/schema';
import { GroceryJobStatus } from '../enum';
import { claimNextJob } from './claim';
import { closeWhileRunning } from './closing';
import { appendJobEvent, eventsOf } from './events';
import { toJob } from './mapper';
import { GroceryJob, GroceryJobEvent } from './model';
import { groceryJob } from './schema';
import { ClosedJob, JobClosing, JobRecord, NewJob, ReportedEvent } from './type';

@Injectable()
export class GroceryJobRepository {
  constructor(@Inject(DATABASE) private readonly database: Database) {}

  // The job and its basket go in together: a run with no lines would be
  // picked up by a browser and fill an empty basket.
  async create(input: NewJob): Promise<GroceryJob> {
    const record = await this.database.transaction(async (transaction): Promise<JobRecord> => {
      const created = insertedRow(
        await transaction
          .insert(groceryJob)
          .values({
            userId: input.userId,
            weekOf: input.weekOf,
            status: GroceryJobStatus.PENDING,
            alertThresholdCents: input.alertThresholdCents ?? null,
          })
          .returning(),
      );

      if (input.lines.length > 0) {
        await transaction.insert(groceryBasketLine).values(basketRowsOf(created.id, input.lines));
      }

      return created;
    });

    return toJob(record, []);
  }

  async findForUser(userId: string, jobId: string): Promise<GroceryJob | undefined> {
    const [record] = await this.database
      .select()
      .from(groceryJob)
      .where(and(eq(groceryJob.id, jobId), eq(groceryJob.userId, userId)));

    if (record === undefined) {
      return undefined;
    }

    return toJob(record, await eventsOf(this.database, record.id));
  }

  async listForUser(userId: string): Promise<GroceryJob[]> {
    const records = await this.database
      .select()
      .from(groceryJob)
      .where(eq(groceryJob.userId, userId))
      .orderBy(desc(groceryJob.createdAt), groceryJob.id);

    return records.map((record): GroceryJob => toJob(record, []));
  }

  async claimNext(
    userId: string,
    deviceId: string,
    claimKey?: string,
  ): Promise<GroceryJob | undefined> {
    return claimNextJob(this.database, userId, deviceId, claimKey);
  }

  async appendEvent(
    jobId: string,
    deviceId: string,
    event: ReportedEvent,
  ): Promise<GroceryJobEvent | undefined> {
    return appendJobEvent(this.database, jobId, deviceId, event);
  }

  // Only a run being worked on can be closed. A second close, which the browser
  // sends when it retries after losing the answer to the first, finds the run
  // already closed and gets it back as it was stored, never rewritten.
  //
  // What closing entails (`whenClosing`) shares the transaction of the status
  // change, and goes first: if it fails the run is still RUNNING and the retry
  // does it all again; if the run turns out to be closed already, it is undone.
  async finish(
    jobId: string,
    deviceId: string,
    closing: JobClosing,
    whenClosing?: (executor: DatabaseExecutor) => Promise<void>,
  ): Promise<ClosedJob | undefined> {
    const ownedByDevice = and(eq(groceryJob.id, jobId), eq(groceryJob.deviceId, deviceId));
    const closed = await closeWhileRunning(this.database, ownedByDevice, closing, whenClosing);

    const [record] =
      closed === undefined
        ? await this.database.select().from(groceryJob).where(ownedByDevice)
        : [closed];
    if (record === undefined) {
      return undefined;
    }

    const job = toJob(record, await eventsOf(this.database, record.id));

    return { job, justClosed: closed !== undefined };
  }
}
