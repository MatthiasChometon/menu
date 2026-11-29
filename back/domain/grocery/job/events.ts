import { and, eq, sql } from 'drizzle-orm';
import { insertedRow } from '../../../infrastructure/database/rows';
import type { Database } from '../../../infrastructure/database/token';
import { GroceryJobEventKind, GroceryJobStatus } from '../enum';
import { toEvent } from './mapper';
import { GroceryJobEvent } from './model';
import { groceryJob, groceryJobEvent } from './schema';
import type { JobEventDetails, ReportedEvent } from './type';

// Reported by the browser that claimed the run, while the run is still its
// to work on: one statement checks that and writes, so a run closed or a
// browser unpaired in between cannot slip an event into somebody's history.
//
// The browser retries a report whose answer it lost, and names the event so
// the retry is recognised: the same name twice records one event, and the
// second call answers with the first, even when the run has closed since.
export const appendJobEvent = async (
  database: Database,
  jobId: string,
  deviceId: string,
  event: ReportedEvent,
): Promise<GroceryJobEvent | undefined> => {
  const { kind, eventId, ...details } = event;
  const newId =
    eventId === undefined ? sql<string>`gen_random_uuid()` : sql<string>`${eventId}::uuid`;
  const records = await database
    .insert(groceryJobEvent)
    .select(
      database
        .select({
          id: newId.as('id'),
          jobId: groceryJob.id,
          kind: sql<GroceryJobEventKind>`${kind}::text`.as('kind'),
          payload: sql<JobEventDetails>`${JSON.stringify(details)}::jsonb`.as('payload'),
          at: sql<Date>`now()`.as('at'),
        })
        .from(groceryJob)
        .where(
          and(
            eq(groceryJob.id, jobId),
            eq(groceryJob.deviceId, deviceId),
            eq(groceryJob.status, GroceryJobStatus.RUNNING),
          ),
        ),
    )
    .onConflictDoNothing({ target: groceryJobEvent.id })
    .returning();

  if (records.length > 0) {
    return toEvent(insertedRow(records));
  }

  return eventId === undefined ? undefined : recordedEvent(database, jobId, deviceId, eventId);
};

const recordedEvent = async (
  database: Database,
  jobId: string,
  deviceId: string,
  eventId: string,
): Promise<GroceryJobEvent | undefined> => {
  const [record] = await database
    .select({ event: groceryJobEvent })
    .from(groceryJobEvent)
    .innerJoin(groceryJob, eq(groceryJob.id, groceryJobEvent.jobId))
    .where(
      and(
        eq(groceryJobEvent.id, eventId),
        eq(groceryJobEvent.jobId, jobId),
        eq(groceryJob.deviceId, deviceId),
      ),
    );

  return record === undefined ? undefined : toEvent(record.event);
};

export const eventsOf = async (database: Database, jobId: string): Promise<GroceryJobEvent[]> => {
  const records = await database
    .select()
    .from(groceryJobEvent)
    .where(eq(groceryJobEvent.jobId, jobId))
    .orderBy(groceryJobEvent.at, groceryJobEvent.id);

  return records.map((record): GroceryJobEvent => toEvent(record));
};
