export const books = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://covers.openlibrary.org/b/id/10909258-L.jpg",
    genre: "fiction",
    rating: 4.2,
    synopsis:
      "Between life and death there is a library, and within that library, the shelves go on forever.",
    year: 2020,
  },
  {
    id: "2",
    title: "Dune",
    author: "Frank Herbert",
    cover: "https://covers.openlibrary.org/b/id/8765039-L.jpg",
    genre: "sci-fi",
    rating: 4.7,
    synopsis:
      "A stunning blend of adventure and mysticism, environmentalism and politics.",
    year: 1965,
  },
  {
    id: "3",
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://covers.openlibrary.org/b/id/10701549-L.jpg",
    genre: "non-fiction",
    rating: 4.5,
    synopsis: "An easy and proven way to build good habits and break bad ones.",
    year: 2018,
  },
  {
    id: "4",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    cover: "https://covers.openlibrary.org/b/id/8352205-L.jpg",
    genre: "fantasy",
    rating: 4.6,
    synopsis:
      "A tale told in Kvothe's own voice about a man who has become a legend.",
    year: 2007,
  },
  {
    id: "5",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    cover: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
    genre: "non-fiction",
    rating: 4.4,
    synopsis: "A brief history of humankind from the Stone Age to the present.",
    year: 2011,
  },
  {
    id: "6",
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover: "https://covers.openlibrary.org/b/id/12800024-L.jpg",
    genre: "sci-fi",
    rating: 4.8,
    synopsis:
      "A lone astronaut must save the earth from disaster in this propulsive thriller.",
    year: 2021,
  },
  {
    id: "7",
    title: "Normal People",
    author: "Sally Rooney",
    cover: "https://covers.openlibrary.org/b/id/9256866-L.jpg",
    genre: "fiction",
    rating: 4.0,
    synopsis:
      "Connell and Marianne grew up in the same small town but the similarities end there.",
    year: 2018,
  },
  {
    id: "8",
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    cover: "https://covers.openlibrary.org/b/id/8765059-L.jpg",
    genre: "fantasy",
    rating: 4.7,
    synopsis:
      "An epic fantasy set in a world of stone and storms, where the greatest war is within.",
    year: 2010,
  },
  // --- fiction ---
  {
    id: "9",
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    cover: "https://covers.openlibrary.org/b/id/8231432-L.jpg",
    genre: "fiction",
    rating: 4.4,
    synopsis:
      "A powerful story of friendship, betrayal, and redemption set against the backdrop of Afghanistan.",
    year: 2003,
  },
  {
    id: "10",
    title: "Lessons in Chemistry",
    author: "Bonnie Garmus",
    cover: "https://covers.openlibrary.org/b/id/12786473-L.jpg",
    genre: "fiction",
    rating: 4.3,
    synopsis:
      "A chemist turned cooking show host in the 1960s challenges the world to think differently.",
    year: 2022,
  },
  // --- sci-fi ---
  {
    id: "11",
    title: "The Hitchhiker's Guide to the Galaxy",
    author: "Douglas Adams",
    cover: "https://covers.openlibrary.org/b/id/8692059-L.jpg",
    genre: "sci-fi",
    rating: 4.5,
    synopsis:
      "Seconds before Earth is demolished for a hyperspace bypass, Arthur Dent is swept into space.",
    year: 1979,
  },
  {
    id: "12",
    title: "Ender's Game",
    author: "Orson Scott Card",
    cover: "https://covers.openlibrary.org/b/id/8226197-L.jpg",
    genre: "sci-fi",
    rating: 4.6,
    synopsis:
      "A brilliant child is trained at a battle school in space to become Earth's greatest military commander.",
    year: 1985,
  },
  // --- non-fiction ---
  {
    id: "13",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    cover: "https://covers.openlibrary.org/b/id/8911721-L.jpg",
    genre: "non-fiction",
    rating: 4.3,
    synopsis:
      "A groundbreaking tour of the mind revealing the two systems that drive the way we think.",
    year: 2011,
  },
  {
    id: "14",
    title: "The Body: A Guide for Occupants",
    author: "Bill Bryson",
    cover: "https://covers.openlibrary.org/b/id/10364888-L.jpg",
    genre: "non-fiction",
    rating: 4.4,
    synopsis:
      "A witty and illuminating journey through the human body and all its astonishing processes.",
    year: 2019,
  },
  // --- fantasy ---
  {
    id: "15",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    cover: "https://covers.openlibrary.org/b/id/8406786-L.jpg",
    genre: "fantasy",
    rating: 4.7,
    synopsis:
      "Bilbo Baggins is swept into an epic quest to reclaim the lost Dwarf Kingdom of Erebor.",
    year: 1937,
  },
  {
    id: "16",
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    cover: "https://covers.openlibrary.org/b/id/8764601-L.jpg",
    genre: "fantasy",
    rating: 4.6,
    synopsis:
      "In a world where ash falls from the sky, a crew of thieves plan to overthrow a god-like ruler.",
    year: 2006,
  },
];
export const genres = ["fiction", "sci-fi", "non-fiction", "fantasy"];

export function getBookById(id) {
  return books.find((b) => b.id === id) ?? null;
}

export function getBooksByGenre(genre) {
  return books.filter((b) => b.genre === genre);
}

export function searchBooks(query) {
  const q = query.toLowerCase();
  return books.filter(
    (b) =>
      b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  );
}