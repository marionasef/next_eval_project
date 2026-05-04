// In-memory store — resets on server restart (fine for mock data)
let reviews = [
  { id: "r1", bookId: "1", userId: "u1", userName: "Alice", rating: 5, comment: "Absolutely loved it. Changed my perspective.", createdAt: "2024-01-10" },
  { id: "r2", bookId: "1", userId: "u2", userName: "Bob", rating: 4, comment: "Beautiful story, a bit slow in the middle.", createdAt: "2024-02-14" },
  { id: "r3", bookId: "2", userId: "u1", userName: "Alice", rating: 5, comment: "A true sci-fi masterpiece. Reads as relevant today.", createdAt: "2024-03-01" },
  { id: "r4", bookId: "6", userId: "u2", userName: "Bob", rating: 5, comment: "Best book I read all year. Impossible to put down.", createdAt: "2024-03-20" },
];

export function getReviewsByBook(bookId) {
  return reviews.filter((r) => r.bookId === bookId);
}

export function addReview({ bookId, userId, userName, rating, comment }) {
  const review = {
    id: `r${Date.now()}`,
    bookId,
    userId,
    userName,
    rating: Number(rating),
    comment,
    createdAt: new Date().toISOString().split("T")[0],
  };
  reviews.push(review);
  return review;
}

export function deleteReview(id, userId) {
  const review = reviews.find((r) => r.id === id);
  if (!review) return { error: "Not found" };
  if (review.userId !== userId) return { error: "Unauthorized" };
  reviews = reviews.filter((r) => r.id !== id);
  return { success: true };
}