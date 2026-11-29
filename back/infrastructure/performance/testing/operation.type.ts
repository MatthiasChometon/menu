import type { BUDGET_MS } from '../../testing/time-budget';
import type { World } from './world.type';

/** One thing a caller can ask of the API, and how fast it has to answer. */
export type Operation = {
  name: string;
  budget: keyof typeof BUDGET_MS;
  /** Builds what one call consumes (a row to delete, a run to close). Not timed. */
  prepare: (world: World) => Promise<string>;
  /** The timed call. */
  run: (world: World, prepared: string) => Promise<void>;
};
