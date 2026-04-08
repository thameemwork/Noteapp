import { useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import type { Note } from "../types";
import { CloseIcon, TagIcon } from "./Icons";

function toLocalInput(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr.slice(0, 16);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

interface NoteModalProps {
  note: Note | null;
  existingTitles: string[];
  onSave: (data: Partial<Note>) => void;
  onClose: () => void;
}

const SUGGESTED_TAGS = ["Personal", "Work", "Ideas", "Important", "Urgent", "AI", "Design", "Development", "Reminder", "Business", "Link", "Test4"];

const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "code-block"],
    ["link"],
    ["clean"],
  ],
};

const QUILL_FORMATS = [
  "header", "bold", "italic", "underline", "strike",
  "color", "background", "list", "blockquote", "code-block", "link",
];

export default function NoteModal({ note, existingTitles, onSave, onClose }: NoteModalProps) {
  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(note?.description || "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(note?.tags || []);
  const [pinned, setPinned] = useState(note?.pinned || false);
  const [reminder, setReminder] = useState(note?.reminder || "");
  const [saving, setSaving] = useState(false);
  const [titleError, setTitleError] = useState("");



  const addTag = (tag: string) => {
    const t = tag.trim();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (existingTitles.some(t => t.toLowerCase() === title.trim().toLowerCase())) {
      setTitleError("A note with this title already exists");
      return;
    }
    setTitleError("");
    setSaving(true);
    try {
      await onSave({
        title,
        description,
        tags,
        pinned,
        reminder: reminder || null,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center z-50 p-4"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-[80%] max-h-[90vh] overflow-y-auto border border-slate-100 dark:border-slate-700/60">
        {/* Header gradient bar */}
        <div className="h-1.5 bg-linear-to-r from-[#ff6b21] via-[#ff6b21] to-orange-500 rounded-t-2xl" />
        <div className="p-7">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {note ? "Edit Note" : "New Note"}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setTitleError(""); }}
                placeholder="Note title..."
                className={`w-full px-4 py-2.5 rounded-xl border ${titleError ? "border-red-400 focus:ring-red-400 focus:border-red-400" : "border-slate-200 dark:border-slate-600 focus:ring-[#ff6b21] focus:border-[#ff6b21]"} bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all text-sm`}
                autoFocus
                required
              />
              {titleError && (
                <p className="mt-1 text-sm text-red-500 font-medium">{titleError}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Description
                </label>
              </div>
              <div className="rich-editor-wrapper rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 overflow-hidden focus-within:ring-2 focus-within:ring-[#ff6b21] focus-within:border-[#ff6b21] transition-all">
                <ReactQuill
                  theme="snow"
                  value={description}
                  onChange={setDescription}
                  modules={QUILL_MODULES}
                  formats={QUILL_FORMATS}
                  placeholder="Write your note here..."
                />
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Tags
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-orange-50 dark:bg-orange-900/30 text-[#ff6b21] dark:text-orange-300 rounded-lg text-sm font-medium"
                  >
                    <TagIcon size={12} /> {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-red-500 cursor-pointer ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(tagInput);
                    }
                  }}
                  placeholder="Add a tag..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b21] focus:border-[#ff6b21]"
                />
                <button
                  type="button"
                  onClick={() => addTag(tagInput)}
                  className="px-3.5 py-2 bg-orange-50 dark:bg-orange-900/30 text-[#ff6b21] dark:text-orange-300 rounded-xl text-sm font-medium hover:bg-orange-100 dark:hover:bg-orange-800/40 transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {SUGGESTED_TAGS.filter((t) => !tags.includes(t)).map((tag) => (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => addTag(tag)}
                    className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-lg text-xs font-medium hover:bg-orange-50 hover:text-[#ff6b21] dark:hover:bg-orange-900/20 dark:hover:text-orange-400 transition-colors cursor-pointer"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Pin & Reminder */}
            <div className="flex flex-col sm:flex-row gap-4 bg-slate-50/80 dark:bg-slate-700/30 rounded-xl p-5 border border-slate-100 dark:border-slate-700/50">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#ff6b21] focus:ring-[#ff6b21]"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Pin this note
                </span>
              </label>

              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Reminder
                </label>
                <input
                  type="datetime-local"
                  value={toLocalInput(reminder)}
                  min={new Date().toISOString().slice(0, 16)}
                  onChange={(e) =>
                    setReminder(e.target.value || "")
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b21]"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium transition-all cursor-pointer text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!title.trim() || saving}
                className="px-6 py-2.5 bg-[#ff6b21] hover:bg-[#e55a10] disabled:opacity-50 text-white rounded-xl font-semibold shadow-sm shadow-orange-200 dark:shadow-none transition-all cursor-pointer text-sm"
              >
                {saving ? "Saving..." : note ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
