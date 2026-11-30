export type SetupStepState = 'done' | 'active' | 'locked';

// Which step the eye should land on: the first one not yet done, 0 when all are.
export const findActiveSetupStep = (extensionReady: boolean, carrefourReady: boolean): number => {
  if (!extensionReady) return 1;
  if (!carrefourReady) return 2;
  return 0;
};

export const resolveSetupStepState = (
  activeStep: number,
  step: number,
  done: boolean,
): SetupStepState => {
  if (done) return 'done';
  return activeStep === step ? 'active' : 'locked';
};
