import { useState } from "react";
import { defaultJournal, type JournalData } from "../data/journal";

const STORAGE_KEY = "herhealth-journal";

export const useJournal = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  const [journal, setJournal] = useState<JournalData>(
    saved ? JSON.parse(saved) : defaultJournal
  );

  const saveJournal = (data: JournalData) => {
    setJournal(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return {
    journal,
    saveJournal,
  };
};