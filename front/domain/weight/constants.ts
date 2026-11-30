import type { CoachStatus } from './composables/useWeightCoach';

// Fixed numbers and tables of the weight diary, by what they tune.

// Room around the plotted area, for the kilogram labels on the left and the
// date labels underneath.
export const CHART_MARGIN = {
  left: 34,
  top: 10,
  bottom: 22,
} as const;

export const COACH_ICONS: Record<CoachStatus, string> = {
  notEnoughData: 'i-lucide-hourglass',
  tooSlow: 'i-lucide-battery-low',
  onTrack: 'i-lucide-check',
  tooFast: 'i-lucide-gauge',
};

export const COACH_BADGE_CLASSES: Record<CoachStatus, string> = {
  notEnoughData: 'bg-elevated text-dimmed',
  tooSlow: 'bg-warning/15 text-warning',
  onTrack: 'bg-primary/15 text-primary',
  tooFast: 'bg-warning/15 text-warning',
};
