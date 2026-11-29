import type { TestApp } from '../../testing/e2e-app';
import type { SEED } from './constants';

export type Who = 'anonymous' | 'reader' | 'admin' | 'device';

export type World = {
  api: TestApp;
  cookies: { reader: string; admin: string };
  deviceToken: string;
  /** Rows the operations that read, update or delete one thing aim at. */
  ids: {
    food: string;
    recipe: string;
    weight: string;
    member: string;
    /** A run taken by the paired browser, which can take events and be finished. */
    runningJob: string;
    bugReport: string;
    improvement: string;
  };
  weekOf: string;
};

export type Caller = Pick<World, 'api' | 'cookies' | 'deviceToken'>;

export type Created = { id: string };
export type Sizes = { [Key in keyof typeof SEED]: number };
