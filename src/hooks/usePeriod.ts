import { useState } from "react";
import { defaultPeriod } from "../data/period";
import type { PeriodData } from "../data/period";

const STORAGE_KEY = "herhealth-period";

export const usePeriod = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  const [period, setPeriod] = useState<PeriodData>(
    saved ? JSON.parse(saved) : defaultPeriod
  );

  const savePeriod = (data: PeriodData) => {
    setPeriod(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return {
    period,
    savePeriod,
  };
};