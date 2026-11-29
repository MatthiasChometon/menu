// A safety valve, not a budget: one or two admins at 10 s x 3 phases each, or a
// push at 5 s, finish well under it. Past it, shutting down matters more than a
// task that is stuck.
export const SETTLE_CEILING_MS = 120_000;
