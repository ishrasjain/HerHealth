export type JournalEntry = {
  id: number;
  title: string;
  content: string;
  date: string;
};

export type JournalData = {
  entries: JournalEntry[];
};

export const defaultJournal: JournalData = {
  entries: [],
};