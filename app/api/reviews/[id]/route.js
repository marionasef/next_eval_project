import { deleteReview } from "@/lib/data/reviews";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId)
    return NextResponse.json({ error: "userId is required" }, { status: 400 });

  const result = deleteReview(id, userId);
  if (result.error)
    return NextResponse.json(result, { status: result.error === "Not found" ? 404 : 403 });

  return NextResponse.json(result);
}