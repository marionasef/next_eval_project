export default function ReviewCard({ review, onDelete, currentUserId }) {
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm font-semibold">
            {review.userName?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div>
            <p className="text-sm font-medium text-stone-800">{review.userName}</p>
            <p className="text-xs text-stone-400">{review.createdAt}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex text-amber-400 text-sm">
            {"★".repeat(review.rating)}
            <span className="text-stone-200">{"★".repeat(5 - review.rating)}</span>
          </div>
          {currentUserId === review.userId && onDelete && (
            <button
              onClick={() => onDelete(review.id)}
              className="text-xs text-red-400 hover:text-red-600 transition-colors ml-2"
            >
              Delete
            </button>
          )}
        </div>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">{review.comment}</p>
    </div>
  );
}