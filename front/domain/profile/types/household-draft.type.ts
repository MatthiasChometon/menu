import type { MeasurementsInput } from '#gql';

// A member being added (no id yet) or edited, before it is saved.
export type HouseholdDraft = { id?: string; name: string; answers?: MeasurementsInput };
