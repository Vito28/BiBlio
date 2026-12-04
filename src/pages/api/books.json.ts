import type { APIRoute } from "astro";
import { allBooks } from "../../data/books";

export const GET: APIRoute = async () => {
  const payload = allBooks.map((book) => ({
    id: book.id,
    slug: book.slug,
    title: book.title,
    author: book.author,
    cover: book.cover,
    price: book.price,
    currency: book.currency,
    rating: book.rating,
    reviewCount: book.reviewCount,
    categories: book.categories,
    tags: book.tags
  }));

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "s-maxage=60, stale-while-revalidate"
    }
  });
};
