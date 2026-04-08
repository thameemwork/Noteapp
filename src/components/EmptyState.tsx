import NoteIcon from "./NoteIcon";
import { SearchIcon } from "./Icons";

interface EmptyStateProps {
  hasNotes: boolean;
}

export default function EmptyState({ hasNotes }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-24 h-24 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
        {hasNotes ? <SearchIcon size={48} /> : <NoteIcon size={48} />}
      </div>
      <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">
        {hasNotes ? "No matching notes" : "No notes yet"}
      </h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-md leading-relaxed text-sm">
        {hasNotes
          ? "Try adjusting your search or filter to find what you're looking for."
          : 'Click the "Add Note" button to create your first note. Your notes are saved automatically!'}
      </p>
    </div>
  );
}
