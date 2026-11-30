export type WeekAdherence = {
  weekOf: string;
  eatenCount: number;
  totalCount: number;
  /** Share of planned meals actually eaten, 0 to 1. */
  rate: number;
};
