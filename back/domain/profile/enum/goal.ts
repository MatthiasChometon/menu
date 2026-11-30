import { registerEnumType } from '@nestjs/graphql';

export enum Goal {
  LOSE_FAT = 'LOSE_FAT',
  MAINTAIN = 'MAINTAIN',
  GAIN_MUSCLE = 'GAIN_MUSCLE',
}

registerEnumType(Goal, {
  name: 'Goal',
  description: 'What the person wants their body weight to do.',
});
