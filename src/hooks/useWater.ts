import { useState } from "react";
import { defaultWater, type WaterData } from "../data/water";

const STORAGE_KEY = "herhealth-water";

export const useWater = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  const [water, setWater] = useState<WaterData>(
    saved ? JSON.parse(saved) : defaultWater
  );

  const saveWater = (data: WaterData) => {
    setWater(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return {
    water,
    saveWater,
  };
};