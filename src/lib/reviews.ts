import type { ProductReview } from "@/types";
import seedReviews from "@/data/reviews.json";

const STORAGE_KEY = "mamanpazi-reviews";

function readLocal(): ProductReview[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ProductReview[];
  } catch {
    return [];
  }
}

/** Seed reviews from mock DB + any locally submitted ratings. */
export function getReviewsForProduct(productId: string): ProductReview[] {
  const seeded = (seedReviews as ProductReview[]).filter(
    (r) => r.productId === productId,
  );
  const local = readLocal().filter((r) => r.productId === productId);
  return [...local, ...seeded].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function submitProductReview(input: {
  productId: string;
  author: string;
  rating: number;
  body: string;
  locale: "en" | "fa";
}): ProductReview {
  const review: ProductReview = {
    id: `rev-local-${Date.now()}`,
    productId: input.productId,
    author: { en: input.author, fa: input.author },
    rating: input.rating,
    body: { en: input.body, fa: input.body },
    createdAt: new Date().toISOString(),
  };
  const all = [review, ...readLocal()].slice(0, 80);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return review;
}

export function averageFromReviews(reviews: ProductReview[]): {
  average: number;
  count: number;
} {
  if (reviews.length === 0) return { average: 0, count: 0 };
  const sum = reviews.reduce((s, r) => s + r.rating, 0);
  return {
    average: Math.round((sum / reviews.length) * 10) / 10,
    count: reviews.length,
  };
}
