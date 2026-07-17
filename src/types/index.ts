export type LocaleString = { en: string; fa: string };

export type ProductCategory =
  | "saffron"
  | "rice"
  | "spices"
  | "sweets"
  | "pantry";

export type ProductRating = {
  average: number;
  count: number;
};

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory | string;
  name: LocaleString;
  price: number;
  /** Original price before discount — when set and > price, show strike + sale. */
  compareAtPrice?: number;
  currency: string;
  image: string;
  accent: string;
  short: LocaleString;
  description: LocaleString;
  variants: string[];
  featured?: boolean;
  inStock?: boolean;
  rating?: ProductRating;
};

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name"
  | "rating";

export type ProductReview = {
  id: string;
  productId: string;
  author: LocaleString;
  rating: number;
  body: LocaleString;
  createdAt: string;
};
