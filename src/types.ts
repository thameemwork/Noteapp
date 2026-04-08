export interface Note {
  id: string;
  title: string;
  description: string;
  tags: string[];
  pinned: boolean;
  reminder: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Analytics {
  totalNotes: number;
  pinnedNotes: number;
  avgLength: number;
  totalChars: number;
  notesThisWeek: number;
  notesThisMonth: number;
  pinnedThisWeek: number;
  pinnedThisMonth: number;
  avgLengthWeek: number;
  avgLengthMonth: number;
  tagCounts: Record<string, number>;
  notesPerDay: Record<string, number>;
  upcomingReminders: Note[];
}
