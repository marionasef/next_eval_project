import { getShelf, addToShelf } from "@/lib/data/shelf";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  if (!userId)
    return NextResponse.json({ error: "userId is required" }, { status: 400 });

  return NextResponse.json(getShelf(userId));
}

export async function POST(request) {
  const body = await request.json();
  const { userId, bookId, status } = body;

  if (!userId || !bookId || !status)
    return NextResponse.json(
      { error: "userId, bookId and status are required" },
      { status: 400 }
    );

  const result = addToShelf(userId, bookId, status);
  if (result.error)
    return NextResponse.json(result, { status: 400 });

  return NextResponse.json(result, { status: 201 });
}