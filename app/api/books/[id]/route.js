import { books } from "@/lib/data/books";
import { NextResponse } from "next/server";

export async function GET(_, { params }) {
  const { id } = await params;
  const book = books.find((b) => b.id === id);
  if (!book) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(book);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const index = books.findIndex((b) => b.id === id);
  if (index === -1)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  books[index] = { ...books[index], ...body };
  return NextResponse.json(books[index]);
}

export async function DELETE(_, { params }) {
  const { id } = await params;
  const index = books.findIndex((b) => b.id === id);
  if (index === -1)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  books.splice(index, 1);
  return NextResponse.json({ success: true });
}