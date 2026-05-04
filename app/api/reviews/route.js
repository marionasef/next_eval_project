import { getReviewsByBook, addReview } from "@/lib/data/reviews";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get("bookId");
  if (!bookId)
    return NextResponse.json({ error: "bookId is required" }, { status: 400 });

  return NextResponse.json(getReviewsByBook(bookId));
}

export async function POST(request) {
  const body = await request.json();
  const { bookId, userId, userName, rating, comment } = body;

  if (!bookId || !userId || !rating) {
    return NextResponse.json(
      { error: "bookId, userId and rating are required" },
      { status: 400 }
    );
  }

  const review = addReview({ bookId, userId, userName: userName ?? "Anonymous", rating, comment: comment ?? "" });
  return NextResponse.json(review, { status: 201 });
}