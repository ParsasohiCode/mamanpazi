export type LocaleString = { en: string; fa: string };

export type ProductCategory =
  | "dishes"
  | "fresh-herbs"
  | "desserts"
  | "jam"
  | "pickles-torshi"
  | "syrup";

export type ProductRating = {
  average: number;
  count: number;
};

/** Size / pack option — price & stock come from the server (mocked in JSON). */
export type WeightUnit = "g" | "kg" | "L" | "pack";

export type ProductVariant = {
  id: string;
  /** Display label, e.g. "100g", "1L", or "2" (pack count). */
  label: string;
  /** Numeric amount used in admin (optional for legacy seed data). */
  weight?: number;
  /** Gram, kilogram, liter, or pack count — optional for legacy seed data. */
  unit?: WeightUnit;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
};

/** Long-form PDP copy — hook pulls the eye; body keeps reading; tip rewards attention. */
export type ProductStory = {
  hook: LocaleString;
  body: LocaleString;
  tip: LocaleString;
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
  /** Optional extra photos for swipe gallery (falls back to food photography). */
  images?: string[];
  accent: string;
  short: LocaleString;
  description: LocaleString;
  /** Rich description between add-to-cart and reviews. */
  story?: ProductStory;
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
