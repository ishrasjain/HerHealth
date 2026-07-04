export type PeriodData = {
  startDate: string;
  cycleLength: number;
  periodLength: number;
  flow: string;
  symptoms: string[];
  notes: string;
};

export const defaultPeriod: PeriodData = {
  startDate: "",
  cycleLength: 28,
  periodLength: 5,
  flow: "Medium",
  symptoms: [],
  notes: "",
};