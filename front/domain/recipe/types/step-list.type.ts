import type { ComputedRef, Ref } from 'vue';

// What a list of recipe steps draws and does: which steps are ticked off or
// have a timer armed, and the amount a mention of an ingredient stands for.
export type StepListState = {
  doneSteps: Ref<Set<number>>;
  allDone: ComputedRef<boolean>;
  progress: ComputedRef<number>;
  amountOf: (foodId: string) => string | undefined;
  isDone: (index: number) => boolean;
  isArmed: (index: number) => boolean;
  toggleStep: (index: number) => void;
  resetSteps: () => void;
  armTimer: (index: number, step: string) => void;
};
