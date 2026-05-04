// In-memory shelf store keyed by userId
let shelves = {
  u1: [
    { id: "s1", bookId: "1", status: "read" },
    { id: "s2", bookId: "2", status: "reading" },
  ],
  u2: [
    { id: "s3", bookId: "6", status: "want-to-read" },
  ],
};

export const STATUSES = ["want-to-read", "reading", "read"];

export function getShelf(userId) {
  return shelves[userId] ?? [];
}

export function addToShelf(userId, bookId, status) {
  if (!shelves[userId]) shelves[userId] = [];
  const existing = shelves[userId].find((s) => s.bookId === bookId);
  if (existing) return { error: "Already on shelf" };
  const entry = { id: `s${Date.now()}`, bookId, status };
  shelves[userId].push(entry);
  return entry;
}

export function updateShelfEntry(userId, entryId, status) {
  const shelf = shelves[userId] ?? [];
  const entry = shelf.find((s) => s.id === entryId);
  if (!entry) return { error: "Not found" };
  entry.status = status;
  return entry;
}

export function removeFromShelf(userId, entryId) {
  if (!shelves[userId]) return { error: "Not found" };
  shelves[userId] = shelves[userId].filter((s) => s.id !== entryId);
  return { success: true };
}