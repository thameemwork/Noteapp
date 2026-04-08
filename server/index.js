import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import { db } from "./firebase.js";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const notesCol = collection(db, "notes");
const configCol = collection(db, "config");

// --- Helper: ensure auth document exists with both users ---
async function ensureAuth() {
  const authRef = doc(configCol, "auth");
  const defaultUsers = [
    { username: "thameem", password: "rio", role: "admin" },
    { username: "user", password: "user123", role: "user" },
  ];

  // Always force-write the correct format to guarantee both accounts work
  await setDoc(authRef, { users: defaultUsers });
  console.log("Auth doc initialized with users:", defaultUsers.map(u => u.username));
}
ensureAuth().catch(console.error);

// --- Helper: parse users from Firestore auth doc ---
function parseUsers(data) {
  if (!data) return null;
  // Format 1: proper users array
  if (Array.isArray(data.users)) return data.users;
  // Format 2: flat fields (username, password, usersname, userpassword)
  const users = [];
  if (data.username && data.password) {
    users.push({ username: data.username, password: data.password, role: "admin" });
  }
  if (data.usersname && data.userpassword) {
    users.push({ username: data.usersname, password: data.userpassword, role: "user" });
  }
  return users.length > 0 ? users : null;
}

// --- Helper: get all notes ---
async function readNotes() {
  const snap = await getDocs(notesCol);
  const notes = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return notes.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

// POST login
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    const authRef = doc(configCol, "auth");
    const snap = await getDoc(authRef);
    const data = snap.exists() ? snap.data() : null;
    const users = parseUsers(data) || [
      { username: "thameem", password: "rio", role: "admin" },
      { username: "user", password: "user123", role: "user" },
    ];
    console.log("Login attempt:", username, "| Available users:", users.map(u => u.username));
    const matched = users.find(
      (u) => u.username === username && u.password === password
    );
    if (matched) {
      return res.json({ success: true, username: matched.username, role: matched.role || "user" });
    }
    return res.status(401).json({ error: "Invalid username or password" });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET all notes
app.get("/api/notes", async (_req, res) => {
  try {
    const notes = await readNotes();
    res.json(notes);
  } catch (err) {
    console.error("Fetch notes error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST create note
app.post("/api/notes", async (req, res) => {
  try {
    const { title, description, tags, pinned, reminder } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    const id = uuidv4();
    const newNote = {
      title: title.trim(),
      description: (description || "").trim(),
      tags: tags || [],
      pinned: pinned || false,
      reminder: reminder || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(notesCol, id), newNote);
    res.status(201).json({ id, ...newNote });
  } catch (err) {
    console.error("Create note error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// PUT update note
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const noteRef = doc(notesCol, id);
    const snap = await getDoc(noteRef);
    if (!snap.exists()) {
      return res.status(404).json({ error: "Note not found" });
    }
    const existing = snap.data();
    const { title, description, tags, pinned, reminder } = req.body;
    const updates = { updatedAt: new Date().toISOString() };
    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (tags !== undefined) updates.tags = tags;
    if (pinned !== undefined) updates.pinned = pinned;
    if (reminder !== undefined) updates.reminder = reminder;
    await updateDoc(noteRef, updates);
    res.json({ id, ...existing, ...updates });
  } catch (err) {
    console.error("Update note error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE note
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const noteRef = doc(notesCol, id);
    const snap = await getDoc(noteRef);
    if (!snap.exists()) {
      return res.status(404).json({ error: "Note not found" });
    }
    await deleteDoc(noteRef);
    res.json({ success: true });
  } catch (err) {
    console.error("Delete note error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET analytics
app.get("/api/analytics", async (_req, res) => {
  try {
    const notes = await readNotes();
    const now = new Date();

    // --- Time boundaries ---
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(now);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const totalNotes = notes.length;
    const pinnedNotes = notes.filter((n) => n.pinned).length;
    const totalChars = notes.reduce((sum, n) => sum + (n.description || "").length, 0);
    const avgLength = totalNotes > 0 ? Math.round(totalChars / totalNotes) : 0;

    // --- Notes created this week / month ---
    const notesThisWeek = notes.filter((n) => n.createdAt && new Date(n.createdAt) >= weekAgo).length;
    const notesThisMonth = notes.filter((n) => n.createdAt && new Date(n.createdAt) >= monthAgo).length;

    // --- Pinned this week / month (based on updatedAt for pin changes, createdAt as fallback) ---
    const pinnedThisWeek = notes.filter((n) => n.pinned && n.createdAt && new Date(n.createdAt) >= weekAgo).length;
    const pinnedThisMonth = notes.filter((n) => n.pinned && n.createdAt && new Date(n.createdAt) >= monthAgo).length;

    // --- Avg length for notes this week / month ---
    const weekNotes = notes.filter((n) => n.createdAt && new Date(n.createdAt) >= weekAgo);
    const monthNotes = notes.filter((n) => n.createdAt && new Date(n.createdAt) >= monthAgo);
    const avgLengthWeek = weekNotes.length > 0 ? Math.round(weekNotes.reduce((s, n) => s + (n.description || "").length, 0) / weekNotes.length) : 0;
    const avgLengthMonth = monthNotes.length > 0 ? Math.round(monthNotes.reduce((s, n) => s + (n.description || "").length, 0) / monthNotes.length) : 0;

    // Tags breakdown
    const tagCounts = {};
    notes.forEach((n) => {
      (n.tags || []).forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    // Notes per day (last 7 days)
    const notesPerDay = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split("T")[0];
      notesPerDay[key] = 0;
    }
    notes.forEach((n) => {
      const key = (n.createdAt || "").split("T")[0];
      if (notesPerDay[key] !== undefined) {
        notesPerDay[key]++;
      }
    });

    // Upcoming reminders
    const upcomingReminders = notes
      .filter((n) => n.reminder && new Date(n.reminder) > now)
      .sort((a, b) => new Date(a.reminder) - new Date(b.reminder))
      .slice(0, 5);

    res.json({
      totalNotes,
      pinnedNotes,
      avgLength,
      totalChars,
      notesThisWeek,
      notesThisMonth,
      pinnedThisWeek,
      pinnedThisMonth,
      avgLengthWeek,
      avgLengthMonth,
      tagCounts,
      notesPerDay,
      upcomingReminders,
    });
  } catch (err) {
    console.error("Analytics error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 3001;

// In production, serve the built frontend
const distPath = path.join(__dirname, "..", "dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // All non-API routes serve index.html (SPA fallback)
  app.get(/^\/(?!api).*/, (_req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("Using Firebase Firestore for data storage");
});
