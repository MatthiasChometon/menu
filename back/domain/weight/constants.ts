// Wide enough to never reject a real body weight, narrow enough to catch a
// stray keystroke (65 typed as 605) before it reaches the diary. Mirrors the
// bounds the front already enforced against localStorage.
export const weightEntryConstraints = (): { minKg: number; maxKg: number } => ({
  minKg: 30,
  maxKg: 300,
});
