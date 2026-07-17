export type LocaleString = { en: string; fa: string };

export type ProductCategory =
  | "saffron"
  | "rice"
  | "spices"
  | "sweets"
  | "pantry";

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory | string;
  name: LocaleString;
  price: number;
  currency: string;
  image: string;
  accent: string;
  short: LocaleString;
  description: LocaleString;
  variants: string[];
  featured?: boolean;
  inStock?: boolean;
};

export type SortOption = "featured" | "price-asc" | "price-desc" | "name";
