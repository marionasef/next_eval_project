import { getShelf } from "@/lib/data/shelf";
import { getBookById } from "@/lib/data/books";
import BookCard from "@/components/BookCard";
import Link from "next/link";
import { notFound } from "next/navigation";

// SSR — shelf is user-specific, must be server-rendered per request
export const dynamic = "force-dynamic";

const STATUS_LABELS = {
  read: "Read",
  reading: "Currently reading",
  "want-to-read": "Want to read",
};

export default async function UserShelfPage({ params }) {
  const { id } = await params;
  const shelf = getShelf(id);

  if (!shelf) notFound();

  // Enrich shelf entries with full book data
  const enriched = shelf
    .map((entry) => ({ ...entry, book: getBookById(entry.bookId) }))
    .filter((e) => e.book);

  const grouped = Object.fromEntries(
    Object.keys(STATUS_LABELS).map((status) => [
      status,
      enriched.filter((e) => e.status === status),
    ])
  );

  return (
    <div className="flex flex-col gap-10 max-w-4xl mx-auto">

      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/" className="text-stone-400 hover:text-stone-600 text-sm transition-colors">Home</Link>
        <span className="text-stone-300">/</span>
        <span className="text-sm text-stone-600">User shelf</span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">Reading shelf</h1>
          <p className="text-stone-500 mt-1">{enriched.length} book{enriched.length !== 1 ? "s" : ""} total</p>
        </div>
      </div>

      {enriched.length === 0 ? (
        <div className="text-center py-20 text-stone-400">
          <p className="text-4xl mb-4">📚</p>
          <p>This shelf is empty</p>
        </div>
      ) : (
        Object.entries(STATUS_LABELS).map(([status, label]) =>
          grouped[status].length > 0 ? (
            <section key={status}>
              <h2 className="text-lg font-semibold text-stone-800 mb-4 flex items-center gap-2">
                {label}
                <span className="text-sm font-normal text-stone-400">
                  ({grouped[status].length})
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {grouped[status].map((entry) => (
                  <BookCard
                    key={entry.id}
                    book={entry.book}
                    shelfStatus={entry.status}
                  />
                ))}
              </div>
            </section>
          ) : null
        )
      )}

      {/* Rendering badge */}
      <div className="flex justify-center">
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-mono">
          🌐 SSR — rendered per request · user-specific data
        </span>
      </div>
    </div>
  );
}