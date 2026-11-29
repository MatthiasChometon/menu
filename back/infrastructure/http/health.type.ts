import type { SQL } from 'drizzle-orm';

export type HealthReport = { status: 'ok' };

// All readiness needs from the database: it can run a statement.
export type Probe = { execute: (query: SQL) => PromiseLike<unknown> };
