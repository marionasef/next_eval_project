import { searchBooks } from "@/lib/data/books";
import BookCard from "@/components/BookCard";
import SearchInput from "@/components/SearchInput";
import Link from "next/link";

// SSR — must read query params from each request
export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }) {
  const { q = "" } = await searchParams;
  const results = q.trim() ? searchBooks(q.trim()) : [];

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-stone-800 mb-2">Search books</h1>
        <p className="text-stone-500 text-sm">Search by title or author name</p>
      </div>

      {/* Search input — client component */}
      <SearchInput initialValue={q} />

      {/* Results */}
      {q.trim() && (
        <div>
          <p className="text-sm text-stone-500 mb-4">
            {results.length > 0
              ? `${results.length} result${results.length !== 1 ? "s" : ""} for "${q}"`
              : `No results for "${q}"`}
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-stone-400">Try a different title or author</p>
              <div className="flex gap-2 justify-center mt-6 flex-wrap">
                {["Dune", "Sapiens", "Atomic"].map((s) => (
                  <Link
                    key={s}
                    href={`/search?q=${s}`}
                    className="px-4 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-stone-500 hover:border-amber-400 hover:text-amber-700 transition-colors"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty state — no query yet */}
      {!q.trim() && (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">📖</p>
          <p className="text-stone-400 mb-6">Start typing to find books</p>
          <div className="flex gap-2 justify-center flex-wrap">
            {["Fiction", "Sci-fi", "Fantasy", "Non-fiction"].map((g) => (
              <Link
                key={g}
                href={`/genre/${g.toLowerCase()}`}
                className="px-4 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-stone-500 hover:border-amber-400 hover:text-amber-700 transition-colors"
              >
                Browse {g}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Rendering badge */}
      <div className="flex justify-center">
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-mono">
          🌐 SSR — rendered per request · reads searchParams
        </span>
      </div>
    </div>
  );
}