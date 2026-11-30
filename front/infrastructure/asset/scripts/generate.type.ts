export type Prompts = {
  recipeStyle: string;
  foodStyle: string;
  equipmentStyle: string;
  negative: string;
  recipes: Record<string, string>;
  foods: Record<string, string>;
  equipment: Record<string, string>;
};

export type ImageKind = 'recipe' | 'food' | 'equipment';

export type Target = [kind: ImageKind, id: string, subject: string];

export type Selection = {
  recipes: boolean;
  foods: boolean;
  equipment: boolean;
  all: boolean;
  only?: string | undefined;
};
