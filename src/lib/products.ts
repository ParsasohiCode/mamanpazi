import productsJson from "@/data/products.json";
import { resolveProductImage } from "@/lib/foodImages";
import type { Product, ProductCategory, SortOption } from "@/types";

/** Seed catalog with category photography (placeholders resolve to food PNGs). */
export const products = (productsJson as Product[]).map((p) => ({
  ...p,
  image: resolveProductImage(p.category, p.slug, p.image),
}));

export const SHOP_CATEGORIES: { id: ProductCategory | "all"; en: string; fa: string }[] =
  [
    { id: "all", en: "All", fa: "همه" },
    { id: "dishes", en: "Dishes", fa: "غذاها" },
    { id: "fresh-herbs", en: "Fresh herbs", fa: "سبزیجات تازه" },
    { id: "desserts", en: "Desserts", fa: "دسرها" },
    { id: "jam", en: "Jam", fa: "مربا" },
    { id: "pickles-torshi", en: "Pickles / Torshi", fa: "ترشی" },
    { id: "syrup", en: "Syrup", fa: "شربت" },
  ];

export function getCategoryLabel(
  categoryId: string,
  locale: "en" | "fa" = "en",
) {
  const known = SHOP_CATEGORIES.find((c) => c.id === categoryId);
  if (known) return known[locale];
  return categoryId;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function filterAndSortProducts(opts: {
  category?: string;
  sort?: SortOption;
  query?: string;
  source?: Product[];
}) {
  const category = opts.category && opts.category !== "all" ? opts.category : null;
  const sort = opts.sort ?? "featured";
  const query = opts.query?.trim().toLowerCase() ?? "";

  let list = [...(opts.source ?? products)];

  if (category) {
    list = list.filter((p) => p.category === category);
  }

  if (query) {
    list = list.filter(
      (p) =>
        p.name.en.toLowerCase().includes(query) ||
        p.name.fa.includes(query) ||
        p.short.en.toLowerCase().includes(query) ||
        p.short.fa.includes(query),
    );
  }

  list.sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name":
        return a.name.en.localeCompare(b.name.en);
      case "rating":
        return (b.rating?.average ?? 0) - (a.rating?.average ?? 0);
      case "featured":
      default:
        return Number(b.featured) - Number(a.featured) || a.name.en.localeCompare(b.name.en);
    }
  });

  return list;
}

export function formatPrice(price: number, locale: "en" | "fa" = "en") {
  const amount = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-CA", {
    maximumFractionDigits: 0,
  }).format(price);
  return `$${amount}`;
}
