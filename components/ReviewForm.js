"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import StarRating from "./StarRating";
import { useRouter } from "next/navigation";

export default function ReviewForm({ bookId }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!session) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        Please{" "}
        <a href="/sign-in" className="font-medium underline">sign in</a>
        {" "}to leave a review.
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a rating");
      return;
    }
    setLoading(true);
    setError("");

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookId,
        userId: session.user.id,
        userName: session.user.name,
        rating,
        comment,
      }),
    });

    if (res.ok) {
      setSuccess(true);
      setComment("");
      setRating(0);
      router.refresh();
    } else {
      setError("Failed to submit review. Try again.");
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800 flex items-center gap-2">
        <span>✓</span> Review submitted! It will appear after the next revalidation.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-stone-50 rounded-xl border border-stone-200 p-5 flex flex-col gap-4">
      <h3 className="font-medium text-stone-800">Write a review</h3>

      <div>
        <p className="text-sm text-stone-600 mb-2">Your rating</p>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <div>
        <label className="text-sm text-stone-600 mb-1 block">Comment (optional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder="What did you think?"
          className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="px-5 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors disabled:opacity-60 w-fit"
      >
        {loading ? "Submitting…" : "Submit review"}
      </button>
    </form>
  );
}