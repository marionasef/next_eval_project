import { books } from "@/lib/data/books";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre");

  const result = genre ? books.filter((b) => b.genre === genre) : books;
  return NextResponse.json(result);
}

export async function POST(request) {
  const body = await request.json();
  const { title, author, genre, synopsis, year } = body;

  if (!title || !author || !genre) {
    return NextResponse.json(
      { error: "title, author and genre are required" },
      { status: 400 }
    );
  }

  const newBook = {
    id: `${Date.now()}`,
    title,
    author,
    genre,
    synopsis: synopsis ?? "",
    year: year ?? new Date().getFullYear(),
    rating: 0,
    cover: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
  };

  books.push(newBook);
  return NextResponse.json(newBook, { status: 201 });
}