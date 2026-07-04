import { useState } from "react";
import { defaultMood, type MoodData } from "../data/Moodss";

const STORAGE_KEY = "herhealth-mood";

export const useMood = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  const [mood, setMood] = useState<MoodData>(
    saved ? JSON.parse(saved) : defaultMood
  );

  const saveMood = (data: MoodData) => {
    setMood(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return {
    mood,
    saveMood,
  };
};