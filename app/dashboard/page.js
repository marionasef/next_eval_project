"use client";

import { useSession } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { getBookById, books } from "@/lib/data/books";
import BookCard from "@/components/BookCard";
import Link from "next/link";
import { useRouter } from "next/navigation";

const STATUSES = ["want-to-read", "reading", "read"];

const STATUS_COLORS = {
  read: "bg-green-100 text-green-800",
  reading: "bg-blue-100 text-blue-800",
  "want-to-read": "bg-amber-100 text-amber-800",
};

const STATUS_LABELS = {
  read: "Read",
  reading: "Currently reading",
  "want-to-read": "Want to read",
};

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [shelf, setShelf] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [addBookId, setAddBookId] = useState("");
  const [addStatus, setAddStatus] = useState("want-to-read");
  const [addError, setAddError] = useState("");

  // Redirect if not logged in
  useEffect(() => {
    if (!isPending && !session) router.push("/sign-in");
  }, [session, isPending, router]);

  // Fetch shelf
  const fetchShelf = async () => {
    if (!session?.user?.id) return;
    setLoading(true);
    const res = await fetch(`/api/shelf?userId=${session.user.id}`);
    const data = await res.json();
    setShelf(data);
    setLoading(false);
  };

  useEffect(() => {
    if (session) fetchShelf();
  }, [session]);

  // Update status
  const handleStatusChange = async (entryId, newStatus) => {
    await fetch(`/api/shelf/${entryId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: session.user.id, status: newStatus }),
    });
    fetchShelf();
  };

  // Remove from shelf
  const handleRemove = async (entryId) => {
    await fetch(`/api/shelf/${entryId}?userId=${session.user.id}`, {
      method: "DELETE",
    });
    fetchShelf();
  };

  // Add to shelf
  const handleAdd = async (e) => {
    e.preventDefault();
    setAddError("");
    const res = await fetch("/api/shelf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: session.user.id,
        bookId: addBookId,
        status: addStatus,
      }),
    });
    const data = await res.json();
    if (data.error) {
      setAddError(data.error);
      return;
    }
    setShowAddModal(false);
    setAddBookId("");
    setAddStatus("want-to-read");
    fetchShelf();
  };

  if (isPending || !session) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  // Enrich shelf with book data
  const enriched = shelf
    .map((entry) => ({ ...entry, book: getBookById(entry.bookId) }))
    .filter((e) => e.book);

  const filtered =
    activeTab === "all"
      ? enriched
      : enriched.filter((e) => e.status === activeTab);

  const counts = {
    all: enriched.length,
    read: enriched.filter((e) => e.status === "read").length,
    reading: enriched.filter((e) => e.status === "reading").length,
    "want-to-read": enriched.filter((e) => e.status === "want-to-read").length,
  };

  // Books not already on shelf
  const availableBooks = books.filter(
    (b) => !shelf.find((e) => e.bookId === b.id)
  );

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">My shelf</h1>
          <p className="text-stone-500 mt-1">
            Welcome back, {session.user.name} 👋
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
        >
          + Add book
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total", value: counts.all, color: "bg-stone-100 text-stone-700" },
          { label: "Read", value: counts.read, color: "bg-green-100 text-green-700" },
          { label: "Reading", value: counts.reading, color: "bg-blue-100 text-blue-700" },
          { label: "Want to read", value: counts["want-to-read"], color: "bg-amber-100 text-amber-700" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-stone-100 p-1 rounded-xl w-fit">
        {["all", ...STATUSES].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              activeTab === tab
                ? "bg-white text-stone-800 shadow-sm"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            {tab === "all" ? "All" : STATUS_LABELS[tab]}
            <span className="ml-1.5 text-xs opacity-60">
              ({counts[tab] ?? 0})
            </span>
          </button>
        ))}
      </div>

      {/* Shelf content */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-stone-400">
          <p className="text-4xl mb-4">📭</p>
          <p>No books here yet</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 px-5 py-2 bg-amber-500 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
          >
            Add your first book
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((entry) => (
            <div key={entry.id} className="bg-white rounded-2xl border border-stone-200 p-4 flex gap-4">
              {/* Mini cover */}
              <Link href={`/books/${entry.book.id}`} className="shrink-0">
                <div className="w-14 h-20 rounded-lg overflow-hidden bg-stone-100">
                  {entry.book.cover ? (
                    <img src={entry.book.cover} alt={entry.book.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">📖</div>
                  )}
                </div>
              </Link>

              {/* Info + controls */}
              <div className="flex flex-col gap-2 flex-1 min-w-0">
                <Link href={`/books/${entry.book.id}`}>
                  <p className="font-medium text-stone-800 text-sm leading-snug line-clamp-2 hover:text-amber-700 transition-colors">
                    {entry.book.title}
                  </p>
                </Link>
                <p className="text-xs text-stone-400">{entry.book.author}</p>

                {/* Status selector */}
                <select
                  value={entry.status}
                  onChange={(e) => handleStatusChange(entry.id, e.target.value)}
                  className={`text-xs px-2 py-1 rounded-lg border-0 font-medium w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400 ${STATUS_COLORS[entry.status]}`}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                  ))}
                </select>

                <button
                  onClick={() => handleRemove(entry.id)}
                  className="text-xs text-red-400 hover:text-red-600 transition-colors text-left"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rendering badge */}
      <div className="flex justify-center">
        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full font-mono">
          ⚛️ CSR — client component · fetches data via API
        </span>
      </div>

      {/* Add book modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && setShowAddModal(false)}
        >
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-stone-800">Add to shelf</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 text-xl leading-none"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAdd} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Book</label>
                <select
                  required
                  value={addBookId}
                  onChange={(e) => setAddBookId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                >
                  <option value="">Select a book…</option>
                  {availableBooks.map((b) => (
                    <option key={b.id} value={b.id}>{b.title} — {b.author}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Status</label>
                <select
                  value={addStatus}
                  onChange={(e) => setAddStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>

              {addError && (
                <p className="text-sm text-red-500 bg-red-50 px-4 py-2 rounded-lg">{addError}</p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-200 text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-medium hover:bg-amber-600 transition-colors"
                >
                  Add to shelf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}