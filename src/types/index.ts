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

/** Size / pack option — price & stock come from the server (mocked in JSON). */
export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory | string;
  name: LocaleString;
  /** Display / sort price — typically the cheapest in-stock variant. */
  price: number;
  /** Original price before discount — when set and > price, show strike + sale. */
  compareAtPrice?: number;
  currency: string;
  image: string;
  accent: string;
  short: LocaleString;
  description: LocaleString;
  variants: ProductVariant[];
  featured?: boolean;
  /** True if at least one variant is in stock. */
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
