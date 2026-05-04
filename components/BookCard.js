import Link from "next/link";

const statusColors = {
  read: "bg-green-100 text-green-800",
  reading: "bg-blue-100 text-blue-800",
  "want-to-read": "bg-amber-100 text-amber-800",
};

export default function BookCard({ book, shelfStatus }) {
  return (
    <Link href={`/books/${book.id}`}>
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full flex flex-col">
        {/* Cover */}
        <div className="bg-stone-100 h-52 flex items-center justify-center overflow-hidden">
          
            <img
              src={book.cover}
              alt={book.title}
              className="h-full w-full object-cover"
            />
        
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-stone-400 uppercase tracking-wide mb-1">{book.genre}</p>
          <h3 className="font-semibold text-stone-800 leading-snug mb-1 line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-stone-500 mb-3">{book.author}</p>

          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-1 text-amber-500 text-sm">
              <span>★</span>
              <span className="font-medium text-stone-700">{book.rating}</span>
            </div>
            {shelfStatus && (
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[shelfStatus]}`}>
                {shelfStatus}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}