import { books, genres } from "@/lib/data/books";
import BookCard from "@/components/BookCard";
import Link from "next/link";

// ISR — rebuilds every 60 seconds
export const revalidate = 60;

export default function HomePage() {
  const featured = books.filter((b) => b.rating >= 4.5);
  const recent = [...books].sort((a, b) => b.year - a.year).slice(0, 4);

  return (
    <div className="flex flex-col gap-12">

      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-stone-800 mb-4">
          Your reading life, organised
        </h1>
        <p className="text-stone-500 text-lg max-w-xl mx-auto mb-8">
          Discover books, track what you read, and share reviews with fellow readers.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/genre/fiction"
            className="px-6 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-colors"
          >
            Browse books
          </Link>
          <Link
            href="/search"
            className="px-6 py-3 bg-white border border-stone-200 text-stone-700 rounded-xl font-medium hover:bg-stone-50 transition-colors"
          >
            Search
          </Link>
        </div>
      </section>

      {/* Genre pills */}
      <section>
        <h2 className="text-xl font-semibold text-stone-800 mb-4">Browse by genre</h2>
        <div className="flex gap-3 flex-wrap">
          {genres.map((genre) => (
            <Link
              key={genre}
              href={`/genre/${genre}`}
              className="px-5 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-600 hover:border-amber-400 hover:text-amber-700 transition-colors capitalize"
            >
              {genre}
            </Link>
          ))}
        </div>
      </section>

      {/* Top rated */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-stone-800">Top rated</h2>
          <Link href="/search" className="text-sm text-amber-600 hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Recently added */}
      <section>
        <h2 className="text-xl font-semibold text-stone-800 mb-4">Recently added</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recent.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Rendering badge — for learning purposes */}
      <div className="flex justify-center">
        <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-mono">
          ⚡ ISR — revalidates every 60s
        </span>
      </div>
    </div>
  );
}