import { registerEnumType } from '@nestjs/graphql';

export enum TrainingType {
  NONE = 'NONE',
  STRENGTH = 'STRENGTH',
  CARDIO = 'CARDIO',
  MIXED = 'MIXED',
}

registerEnumType(TrainingType, {
  name: 'TrainingType',
  description:
    'What the sessions are made of; an hour of cardio costs more than an hour of lifting.',
});
