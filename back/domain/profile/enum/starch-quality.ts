import { registerEnumType } from '@nestjs/graphql';

export enum StarchQuality {
  WHOLEGRAIN = 'WHOLEGRAIN',
  MIXED = 'MIXED',
  REFINED = 'REFINED',
}

registerEnumType(StarchQuality, {
  name: 'StarchQuality',
  description:
    'How refined the starches eaten are. This sets the fibre target: wholegrain starches carry several times the fibre of refined ones.',
});
