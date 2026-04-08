import { useEffect } from "react";
import type { Note } from "../types";
import { printNote } from "../utils/printNote";
import { exportNoteToWord } from "../utils/exportWord";
import { PinIcon, TagIcon, BellIcon, PrintIcon, WordIcon, TrashIcon, EditIcon, CloseIcon } from "./Icons";

interface NoteDetailModalProps {
  note: Note;
  isAdmin?: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NoteDetailModal({ note, isAdmin = true, onClose, onEdit, onDelete }: NoteDetailModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const hasReminder = note.reminder && new Date(note.reminder) > new Date();

  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center z-50 p-4"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-[80%] max-h-[90vh] overflow-y-auto border border-slate-100 dark:border-slate-700/60">
        {/* Top gradient bar */}
        <div className="h-1.5 bg-linear-to-r from-[#ff6b21] via-[#ff6b21] to-orange-500 rounded-t-2xl" />
        <div className="p-7">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-2 mb-2">
                {note.pinned && (
                  <span className="bg-orange-50 dark:bg-orange-900/30 text-[#ff6b21] dark:text-orange-400 text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1.5">
                    <PinIcon size={12} /> Pinned
                  </span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white leading-tight">
                {note.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-3">
                <span className="bg-slate-50 dark:bg-slate-700/80 px-2.5 py-1 rounded-lg">{formatDate(note.createdAt)}</span>
                {note.updatedAt !== note.createdAt && (
                  <span className="bg-slate-50 dark:bg-slate-700/80 px-2.5 py-1 rounded-lg">Edited {formatDate(note.updatedAt)}</span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer text-slate-400 hover:text-slate-600"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          {/* Tags */}
          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {note.tags.filter((tag) => isAdmin || !["Personal", "Business", "Link"].includes(tag)).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-orange-50 dark:bg-orange-900/30 text-[#ff6b21] dark:text-orange-300 rounded-lg text-xs font-medium flex items-center gap-1.5"
                >
                  <TagIcon size={12} /> {tag}
                </span>
              ))}
            </div>
          )}

          {/* Reminder */}
          {hasReminder && (
            <div className="text-sm text-[#ff6b21] dark:text-orange-400 mb-5 flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 px-4 py-3 rounded-xl border border-orange-100 dark:border-orange-800/50">
              <BellIcon size={16} /> Reminder: {formatDate(note.reminder!)}
            </div>
          )}

          {/* Description */}
          <div className="bg-slate-50/80 dark:bg-slate-700/30 rounded-xl p-6 mb-5 min-h-50 max-h-100 overflow-y-auto border border-slate-100 dark:border-slate-700/50">
            {note.description ? (
              <div
                className="text-slate-700 dark:text-slate-300 leading-relaxed prose dark:prose-invert max-w-none prose-orange text-[14px]"
                dangerouslySetInnerHTML={{ __html: note.description }}
              />
            ) : (
              <p className="text-slate-400 dark:text-slate-500 italic">No description</p>
            )}
          </div>

          {/* Footer info */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-5">
            <span className="bg-slate-50 dark:bg-slate-700/80 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg font-medium">{note.description.length} characters</span>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-5 border-t border-slate-100 dark:border-slate-700/50">
            {isAdmin && (
            <div className="flex gap-2">
              <button
                onClick={() => printNote(note)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 font-medium transition-all cursor-pointer flex items-center gap-2 text-sm"
              >
                <PrintIcon size={16} /> Print
              </button>
              <button
                onClick={() => exportNoteToWord(note)}
                className="px-4 py-2.5 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-[#ff6b21] dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-800/30 font-medium transition-all cursor-pointer flex items-center gap-2 text-sm"
              >
                <WordIcon size={16} /> Word
              </button>
            </div>
            )}
            {isAdmin && (
            <div className="flex gap-2">
              <button
                onClick={onDelete}
                className="px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-800/20 font-medium transition-all cursor-pointer flex items-center gap-2 text-sm"
              >
                <TrashIcon size={16} /> Delete
              </button>
              <button
                onClick={onEdit}
                className="px-5 py-2.5 rounded-xl bg-[#ff6b21] hover:bg-[#e55a10] text-white font-semibold shadow-sm shadow-orange-200 dark:shadow-none transition-all cursor-pointer flex items-center gap-2 text-sm"
              >
                <EditIcon size={16} /> Edit
              </button>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
