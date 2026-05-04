import { genres, getBooksByGenre } from "@/lib/data/books";
import BookCard from "@/components/BookCard";
import Link from "next/link";
import { notFound } from "next/navigation";

// SSG — all genre pages built at compile time
export const dynamic = "force-static";

export async function generateStaticParams() {
  return genres.map((genre) => ({ slug: genre }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `${slug.charAt(0).toUpperCase() + slug.slice(1)} books — BookClub`,
  };
}

export default async function GenrePage({ params }) {
  const { slug } = await params;

  if (!genres.includes(slug)) notFound();

  const books = getBooksByGenre(slug);

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/" className="text-stone-400 hover:text-stone-600 text-sm transition-colors">
          Home
        </Link>
        <span className="text-stone-300">/</span>
        <span className="text-sm text-stone-600 capitalize">{slug}</span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-800 capitalize">{slug}</h1>
          <p className="text-stone-500 mt-1">{books.length} books in this genre</p>
        </div>

        {/* Other genres */}
        <div className="hidden sm:flex gap-2 flex-wrap justify-end">
          {genres
            .filter((g) => g !== slug)
            .map((genre) => (
              <Link
                key={genre}
                href={`/genre/${genre}`}
                className="px-4 py-1.5 bg-white border border-stone-200 rounded-full text-xs font-medium text-stone-500 hover:border-amber-400 hover:text-amber-700 transition-colors capitalize"
              >
                {genre}
              </Link>
            ))}
        </div>
      </div>

      {/* Books grid */}
      {books.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-stone-400">
          <p className="text-4xl mb-4">📭</p>
          <p className="text-lg">No books in this genre yet</p>
        </div>
      )}

      {/* Rendering badge */}
      <div className="flex justify-center pt-4">
        <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full font-mono">
          🏗️ SSG — built at compile time · generateStaticParams
        </span>
      </div>
    </div>
  );
}