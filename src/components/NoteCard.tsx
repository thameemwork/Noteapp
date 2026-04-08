import type { Note } from "../types";
import { PinIcon, UnpinIcon, EditIcon, TrashIcon, TagIcon, BellIcon } from "./Icons";

const TAG_COLORS: Record<string, string> = {
  Personal: "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300",
  Work: "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300",
  Ideas: "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300",
  Todo: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300",
  Important: "bg-orange-50 dark:bg-orange-900/30 text-[#ff6b21] dark:text-orange-300",
  Urgent: "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300",
  AI: "bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-300",
  Design: "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300",
  Development: "bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-300",
  Reminder: "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300",
  Business: "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300",
  Link: "bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-300",
  Test4: "bg-lime-50 dark:bg-lime-900/30 text-lime-600 dark:text-lime-300",
};
const DEFAULT_TAG = "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300";

interface NoteCardProps {
  note: Note;
  isAdmin?: boolean;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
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

function stripHtml(html: string) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

export default function NoteCard({ note, isAdmin = true, onClick, onEdit, onDelete, onTogglePin }: NoteCardProps) {
  const hasReminder = note.reminder && new Date(note.reminder) > new Date();

  return (
    <div
      onClick={onClick}
      className={`group relative bg-white dark:bg-slate-800/80 rounded-xl cursor-pointer overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
        note.pinned
          ? "ring-1 ring-orange-200 dark:ring-orange-700/50 shadow-md shadow-orange-50 dark:shadow-none"
          : "shadow-sm hover:shadow-orange-100/50 dark:hover:shadow-none border border-slate-100 dark:border-slate-700/60"
      }`}
    >
      {/* Top gradient accent */}
      <div className={`h-1 ${note.pinned ? "bg-linear-to-r from-[#ff6b21] to-orange-500" : "bg-linear-to-r from-[#ff8b51] to-[#e55a10]"}`} />

      <div className="p-5">
        {/* Pin badge */}
        {note.pinned && (
          <div className="absolute top-4 right-4 bg-orange-50 dark:bg-orange-900/40 rounded-lg w-7 h-7 flex items-center justify-center shadow-sm">
            <PinIcon size={16} />
          </div>
        )}

        {/* Header */}
        <h3 className="text-sm font-bold text-[#3c3c3c] dark:text-slate-200 pr-8 line-clamp-2 mb-2 leading-snug">
          {note.title}
        </h3>

        {/* Description */}
        {note.description && (
          <p className="text-slate-500 dark:text-slate-400 text-[14px] mb-3 line-clamp-3 leading-relaxed">
            {stripHtml(note.description)}
          </p>
        )}

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-0.75 p-1.75">
            {note.tags.filter((tag) => isAdmin || !["Personal", "Business", "Link"].includes(tag)).map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium flex items-center gap-0.75 ${TAG_COLORS[tag] || DEFAULT_TAG}`}
              >
                <TagIcon size={11} /> {tag}
              </span>
            ))}
          </div>
        )}

        {/* Reminder indicator */}
        {hasReminder && (
          <div className="text-[11px] text-[#ff6b21] dark:text-orange-400 mb-3 flex items-center gap-1.5 bg-orange-50 dark:bg-orange-900/20 rounded-md px-2.5 py-1 w-fit">
            <BellIcon size={12} /> {formatDate(note.reminder!)}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/50">
          <div className="text-[11px] text-slate-400 dark:text-slate-500">
            {formatDate(note.createdAt)}
          </div>
          {isAdmin && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
            <button
              onClick={(e) => { e.stopPropagation(); onTogglePin(); }}
              className="p-1.5 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/30 transition-colors cursor-pointer text-xs"
              title={note.pinned ? "Unpin" : "Pin"}
            >
              {note.pinned ? <PinIcon size={14} /> : <UnpinIcon size={14} />}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(); }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Edit"
            >
              <EditIcon size={14} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
              title="Delete"
            >
              <TrashIcon size={14} />
            </button>
          </div>)}
        </div>
      </div>
    </div>
  );
}
