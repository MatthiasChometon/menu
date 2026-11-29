import { registerEnumType } from '@nestjs/graphql';

export enum Appetite {
  SMALL = 'SMALL',
  AVERAGE = 'AVERAGE',
  LARGE = 'LARGE',
}

registerEnumType(Appetite, {
  name: 'Appetite',
  description:
    'How much food the person comfortably eats. It does not move the targets, only how they are spread: a small appetite needs denser meals rather than bigger ones.',
});
