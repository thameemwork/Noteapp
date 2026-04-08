import { useState, useRef, useEffect } from "react";
import type { Note } from "../types";
import NoteIcon from "./NoteIcon";
import { NotesIcon, AnalyticsIcon, SunIcon, MoonIcon, BellIcon, ClockIcon, LogoutIcon } from "./Icons";

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
  view: "notes" | "analytics";
  onViewChange: (view: "notes" | "analytics") => void;
  username?: string;
  onLogout?: () => void;
  isAdmin?: boolean;
  dueReminders: Note[];
  reminderNotes: Note[];
  onDismissReminder: (note: Note) => void;
}

export default function Header({ darkMode, onToggleDark, view, onViewChange, username, onLogout, isAdmin = true, reminderNotes, onDismissReminder }: HeaderProps) {
  const [showReminders, setShowReminders] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setShowReminders(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/60 sticky top-0 z-40">
      <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
          <span className="bg-orange-50 dark:bg-orange-900/30 rounded-lg p-1 shadow-sm shadow-orange-200 dark:shadow-none flex items-center justify-center">
            <NoteIcon size={28} />
          </span>
          <span className="hidden sm:inline bg-linear-to-r from-[#ff6b21] via-orange-500 to-[#ff6b21] bg-clip-text text-transparent font-extrabold text-lg tracking-tight">NoteApp</span>
        </h1>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="flex bg-slate-100/80 dark:bg-slate-800/80 rounded-lg p-0.5 gap-0.5">
            <button
              onClick={() => onViewChange("notes")}
              className={`px-3 sm:px-4 py-1.5 rounded-md text-[11px] sm:text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                view === "notes"
                  ? "bg-white dark:bg-slate-700 text-[#ff6b21] dark:text-orange-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              <NotesIcon size={14} /> <span className="hidden xs:inline">Notes</span>
            </button>
            <button
              onClick={() => onViewChange("analytics")}
              className={`px-3 sm:px-4 py-1.5 rounded-md text-[11px] sm:text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                view === "analytics"
                  ? "bg-white dark:bg-slate-700 text-[#ff6b21] dark:text-orange-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              <AnalyticsIcon size={14} /> <span className="hidden xs:inline">Analytics</span>
            </button>
          </nav>
          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 hidden sm:block" />
          <button
            onClick={onToggleDark}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            title="Toggle dark mode"
          >
            <span className="text-sm">{darkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}</span>
          </button>
          {username && onLogout && (
            <div className="flex items-center gap-2 ml-1 pl-2 sm:pl-3 border-l border-slate-200 dark:border-slate-700">
              <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 font-medium bg-slate-50 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                {username}
              </span>

              {/* Notification bell */}
              {isAdmin && (
              <div className="relative" ref={panelRef}>
                <button
                  onClick={() => setShowReminders(!showReminders)}
                  className="relative p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                  title="Reminders"
                >
                  <BellIcon size={18} />
                  {reminderNotes.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center">
                      <span className="absolute w-3.5 h-3.5 bg-emerald-400 rounded-full animate-pulse-green" />
                      <span className="relative w-2.5 h-2.5 bg-emerald-500 rounded-full flex items-center justify-center text-[7px] text-white font-bold">
                        {reminderNotes.length > 9 ? "9+" : reminderNotes.length}
                      </span>
                    </span>
                  )}
                </button>

                {/* Reminder dropdown */}
                {showReminders && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-700/30">
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white">Reminders</h3>
                    </div>
                    {reminderNotes.length === 0 ? (
                      <div className="px-4 py-6 text-center">
                        <p className="text-[11px] text-slate-400">No reminders set</p>
                      </div>
                    ) : (
                      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                        {reminderNotes.map((note) => {
                          const isDue = new Date(note.reminder!) <= new Date();
                          return (
                            <div key={note.id} className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${isDue ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''}`}>
                              <input
                                type="checkbox"
                                onChange={() => onDismissReminder(note)}
                                className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">{note.title}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                                  <ClockIcon size={10} />
                                  {new Date(note.reminder!).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                                </p>
                                {isDue && <span className="text-[9px] font-semibold text-amber-600 dark:text-amber-400">Due now</span>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              )}
              <button
                onClick={onLogout}
                className="px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
              >
                <LogoutIcon size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
