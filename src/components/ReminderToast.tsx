import { useState, useEffect, useCallback } from "react";
import type { Note } from "../types";
import { BellIcon, CloseIcon, ClockIcon } from "./Icons";

interface ReminderToastProps {
  notes: Note[];
  onDismiss: (note: Note) => void;
}

const AUTO_CLOSE_MS = 3 * 60 * 1000; // 3 minutes

function ReminderToastItem({ note, onDismiss }: { note: Note; onDismiss: (note: Note) => void }) {
  const [visible, setVisible] = useState(true);

  const dismiss = useCallback(() => {
    setVisible(false);
    onDismiss(note);
  }, [note, onDismiss]);

  useEffect(() => {
    const timer = setTimeout(dismiss, AUTO_CLOSE_MS);
    return () => clearTimeout(timer);
  }, [dismiss]);

  if (!visible) return null;

  const reminderDate = note.reminder ? new Date(note.reminder) : null;
  const formattedDate = reminderDate
    ? reminderDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit" })
    : "";
  const formattedTime = reminderDate
    ? reminderDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
    : "";

  return (
    <div className="bg-[#ff6b21] text-white px-5 py-4 rounded-xl shadow-lg flex items-start gap-3 animate-reminder-blink">
      <span className="mt-0.5"><BellIcon size={22} /></span>
      <div className="flex-1">
        <p className="font-semibold text-sm">{note.title}</p>
        <p className="text-xs text-orange-200 mt-1 flex items-center gap-1.5">
          <ClockIcon size={12} />
          {formattedDate} {formattedTime}
        </p>
      </div>
      <button
        onClick={dismiss}
        className="text-white/60 hover:text-white cursor-pointer text-lg font-bold"
      >
        <CloseIcon size={14} />
      </button>
    </div>
  );
}

export default function ReminderToast({ notes, onDismiss }: ReminderToastProps) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notes.map((note) => (
        <ReminderToastItem key={note.id} note={note} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
