import { useState, useEffect, useCallback } from "react";
import type { Note } from "./types";
import * as api from "./api";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import NoteCard from "./components/NoteCard";
import NoteModal from "./components/NoteModal";
import EmptyState from "./components/EmptyState";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import LoginPage from "./components/LoginPage";
import NoteDetailModal from "./components/NoteDetailModal";
import ConfirmDialog from "./components/ConfirmDialog";
import Toast from "./components/Toast";
import type { ToastData } from "./components/Toast";
import ReminderToast from "./components/ReminderToast";
import { exportNotesToPDF } from "./utils/exportPdf";
import { ExportIcon, PlusIcon, TagIcon } from "./components/Icons";

type View = "notes" | "analytics";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
    return sessionStorage.getItem("noteapp_user") !== null;
  });
  const [username, setUsername] = useState(() => {
    return sessionStorage.getItem("noteapp_user") || "";
  });
  const [userRole, setUserRole] = useState(() => {
    return sessionStorage.getItem("noteapp_role") || "user";
  });
  const isAdmin = userRole === "admin";
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });
  const [view, setView] = useState<View>("notes");
  const [dueReminders, setDueReminders] = useState<Note[]>([]);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Note | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback((message: string, type: ToastData["type"] = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadNotes = useCallback(async () => {
    try {
      const data = await api.fetchNotes();
      setNotes(data);
    } catch (err) {
      console.error("Failed to load notes:", err);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  // Check reminders every 30 seconds
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const due = notes.filter(
        (n) => n.reminder && new Date(n.reminder) <= now
      );
      setDueReminders((prev) => {
        const prevIds = new Set(prev.map((n) => n.id));
        const newDue = due.filter((n) => !prevIds.has(n.id));
        return [...prev, ...newDue];
      });
    };
    check();
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, [notes]);

  const handleSave = async (data: Partial<Note>) => {
    if (editingNote) {
      await api.updateNote(editingNote.id, data);
      showToast("Note updated successfully");
    } else {
      await api.createNote(data);
      showToast("Note created successfully");
    }
    setModalOpen(false);
    setEditingNote(null);
    loadNotes();
  };

  const handleDeleteRequest = (note: Note) => {
    setViewingNote(null);
    setDeleteConfirm(note);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm) return;
    await api.deleteNote(deleteConfirm.id);
    showToast("Note deleted successfully");
    setDeleteConfirm(null);
    loadNotes();
  };

  const handleTogglePin = async (note: Note) => {
    await api.updateNote(note.id, { pinned: !note.pinned });
    showToast(note.pinned ? "Note unpinned" : "Note pinned");
    loadNotes();
  };

  const handleEdit = (note: Note) => {
    setViewingNote(null);
    setEditingNote(note);
    setModalOpen(true);
  };

  const handleDismissReminder = async (note: Note) => {
    await api.updateNote(note.id, { reminder: null });
    showToast("Reminder dismissed", "info");
    setDueReminders((prev) => prev.filter((n) => n.id !== note.id));
    loadNotes();
  };

  const allTags = [...new Set(notes.flatMap((n) => n.tags))].sort().filter((t) => isAdmin || !["Personal", "Business", "Link"].includes(t));

  const reminderNotes = notes
    .filter((n) => n.reminder)
    .sort((a, b) => new Date(a.reminder!).getTime() - new Date(b.reminder!).getTime());

  const handleLogin = (user: string, role: string) => {
    sessionStorage.setItem("noteapp_user", user);
    sessionStorage.setItem("noteapp_role", role);
    setUsername(user);
    setUserRole(role);
    setLoggedIn(true);
    showToast(`Welcome back, ${user}!`);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("noteapp_user");
    sessionStorage.removeItem("noteapp_role");
    setUsername("");
    setUserRole("user");
    setLoggedIn(false);
  };

  const filtered = notes
    .filter((n) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTag = !tagFilter || n.tags.includes(tagFilter);
      return matchesSearch && matchesTag;
    })
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  if (!loggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
      <Header
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        view={view}
        onViewChange={setView}
        username={username}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        dueReminders={dueReminders}
        reminderNotes={reminderNotes}
        onDismissReminder={handleDismissReminder}
      />

      <main className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {view === "analytics" ? (
          <AnalyticsDashboard />
        ) : (
          <>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <SearchBar value={search} onChange={setSearch} />
              {isAdmin && (
              <div className="flex gap-2">
              <button
                onClick={() => exportNotesToPDF(notes)}
                disabled={notes.length === 0}
                className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#ff6b21] dark:hover:border-[#ff6b21] disabled:opacity-50 text-slate-600 dark:text-slate-300 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-xs shadow-sm"
              >
                <ExportIcon size={14} /> Export PDF
              </button>
              <button
                onClick={() => {
                  setEditingNote(null);
                  setModalOpen(true);
                }}
                className="px-4 py-2 bg-[#ff6b21] hover:bg-[#e55a10] text-white rounded-lg font-semibold shadow-sm shadow-orange-200 dark:shadow-none transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-xs"
              >
                <PlusIcon size={14} /> Add Note
              </button>
              </div>
              )}
            </div>

            {/* Tag filters */}
            {allTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setTagFilter(null)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    !tagFilter
                      ? "bg-[#ff6b21] text-white shadow-sm shadow-orange-200 dark:shadow-none"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-[#ff6b21] dark:hover:border-[#ff6b21] shadow-sm"
                  }`}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setTagFilter(tag === tagFilter ? null : tag)}
                    className={`px-3 py-1.5 flex items-center justify-center gap-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      tag === tagFilter
                        ? "bg-[#ff6b21] text-white shadow-sm shadow-orange-200 dark:shadow-none"
                        : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-[#ff6b21] dark:hover:border-[#ff6b21] shadow-sm"
                    }`}
                  >
                    <TagIcon size={11} /> {tag}
                  </button>
                ))}
              </div>
            )}

            {filtered.length === 0 ? (
              <EmptyState hasNotes={notes.length > 0} />
            ) : (
                <div className="notes-grid">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    isAdmin={isAdmin}
                    onClick={() => setViewingNote(note)}
                    onEdit={() => handleEdit(note)}
                    onDelete={() => handleDeleteRequest(note)}
                    onTogglePin={() => handleTogglePin(note)}
                  />
                ))}
              </div></div>
            )}
          </>
        )}
      </main>

      {viewingNote && (
        <NoteDetailModal
          note={viewingNote}
          isAdmin={isAdmin}
          onClose={() => setViewingNote(null)}
          onEdit={() => handleEdit(viewingNote)}
          onDelete={() => handleDeleteRequest(viewingNote)}
        />
      )}

      {modalOpen && (
        <NoteModal
          note={editingNote}
          existingTitles={notes.filter(n => n.id !== editingNote?.id).map(n => n.title)}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditingNote(null);
          }}
        />
      )}

      <Toast toasts={toasts} onRemove={removeToast} />

      <ReminderToast notes={dueReminders} onDismiss={handleDismissReminder} />

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Note"
          message={`Are you sure you want to delete "${deleteConfirm.title}"? This action cannot be undone.`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}
