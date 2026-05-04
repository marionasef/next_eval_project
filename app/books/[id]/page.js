import { books, getBookById } from "@/lib/data/books";
import { getReviewsByBook } from "@/lib/data/reviews";
import ReviewCard from "@/components/ReviewCard";
import ReviewForm from "@/components/ReviewForm";
import Link from "next/link";
import { notFound } from "next/navigation";

// ISR — revalidates every 30 seconds to show new reviews
export const revalidate = 30;

export async function generateStaticParams() {
  return books.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) return { title: "Book not found" };
  return { title: `${book.title} — BookClub` };
}

export default async function BookPage({ params }) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) notFound();

  const reviews = getReviewsByBook(id);
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : book.rating;

  return (
    <div className="flex flex-col gap-10 max-w-4xl mx-auto">

      {/* Breadcrumb */}
      <div className="flex items-center gap-3">
        <Link href="/" className="text-stone-400 hover:text-stone-600 text-sm transition-colors">Home</Link>
        <span className="text-stone-300">/</span>
        <Link href={`/genre/${book.genre}`} className="text-stone-400 hover:text-stone-600 text-sm capitalize transition-colors">{book.genre}</Link>
        <span className="text-stone-300">/</span>
        <span className="text-sm text-stone-600 line-clamp-1">{book.title}</span>
      </div>

      {/* Book hero */}
      <div className="flex flex-col sm:flex-row gap-8">
        {/* Cover */}
        <div className="shrink-0">
          <div className="w-44 h-64 rounded-xl overflow-hidden bg-stone-100 shadow-md mx-auto sm:mx-0">
            {book.cover ? (
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-5xl">📖</div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 flex-1">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-600 font-medium">{book.genre}</span>
            <h1 className="text-3xl font-bold text-stone-800 mt-1">{book.title}</h1>
            <p className="text-stone-500 mt-1 text-lg">{book.author} · {book.year}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex text-amber-400 text-xl">
              {"★".repeat(Math.round(Number(avgRating)))}
              <span className="text-stone-200">{"★".repeat(5 - Math.round(Number(avgRating)))}</span>
            </div>
            <span className="font-semibold text-stone-800">{avgRating}</span>
            <span className="text-stone-400 text-sm">({reviews.length} review{reviews.length !== 1 ? "s" : ""})</span>
          </div>

          <p className="text-stone-600 leading-relaxed">{book.synopsis}</p>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl font-medium text-sm hover:bg-amber-600 transition-colors w-fit"
          >
            + Add to my shelf
          </Link>
        </div>
      </div>

      {/* Reviews section */}
      <div className="border-t border-stone-100 pt-10">
        <h2 className="text-xl font-semibold text-stone-800 mb-6">
          Reviews{" "}
          <span className="text-stone-400 font-normal text-base">({reviews.length})</span>
        </h2>

        {/* Review form — client component embedded in ISR page */}
        <ReviewForm bookId={book.id} />

        {/* Reviews list */}
        <div className="flex flex-col gap-4 mt-8">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <div className="text-center py-12 text-stone-400">
              <p className="text-3xl mb-3">✍️</p>
              <p>No reviews yet — be the first!</p>
            </div>
          )}
        </div>
      </div>

      {/* Rendering badge */}
      <div className="flex justify-center">
        <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-mono">
          ⚡ ISR — revalidates every 30s
        </span>
      </div>
    </div>
  );
}