import { updateShelfEntry, removeFromShelf } from "@/lib/data/shelf";
import { NextResponse } from "next/server";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const { userId, status } = body;

  if (!userId || !status)
    return NextResponse.json({ error: "userId and status are required" }, { status: 400 });

  const result = updateShelfEntry(userId, id, status);
  if (result.error)
    return NextResponse.json(result, { status: 404 });

  return NextResponse.json(result);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId)
    return NextResponse.json({ error: "userId is required" }, { status: 400 });

  const result = removeFromShelf(userId, id);
  if (result.error)
    return NextResponse.json(result, { status: 404 });

  return NextResponse.json(result);
}