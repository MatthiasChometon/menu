import { registerEnumType } from '@nestjs/graphql';

export enum DailyActivity {
  SEATED = 'SEATED',
  ON_FEET = 'ON_FEET',
  PHYSICAL = 'PHYSICAL',
}

registerEnumType(DailyActivity, {
  name: 'DailyActivity',
  description:
    'How the day is spent away from training. Asked separately from training so that a desk job and daily sessions can both be true of the same person.',
});
