export type FoodDishId =
  | "jeweledRice"
  | "ghormehSabzi"
  | "saffronChicken"
  | "herbKitchen";

export const FOOD_IMAGES: Record<FoodDishId, string> = {
  jeweledRice: "/images/food/5973457901764415083.jpg", // sholeh zard / saffron rice aesthetic
  ghormehSabzi: "/images/food/5970653047601958513.jpg", // ash / herb stew bowl
  saffronChicken: "/images/food/5972976972801445348.jpg", // stuffed chicken + saffron rice
  herbKitchen: "/images/food/5973138738449681890.jpg", // pantry jars
};

export const PRODUCT_PLACEHOLDER = "/images/products/placeholder.svg";

/** Resolve a product image — prefer category photography over generic placeholders. */
export function resolveProductImage(
  category: string,
  slug = "",
  fallback?: string,
) {
  if (fallback && !fallback.endsWith("placeholder.svg")) return fallback;
  return FOOD_IMAGES[dishForCategory(category, slug)];
}

export function dishForCategory(category: string, slug = ""): FoodDishId {
  const key = `${category} ${slug}`.toLowerCase();
  if (key.includes("ghormeh") || key.includes("stew")) return "ghormehSabzi";
  if (
    key.includes("chicken") ||
    key.includes("morgh") ||
    key.includes("saffron") ||
    key.includes("gaz") ||
    key.includes("sweet")
  ) {
    return "saffronChicken";
  }
  if (
    key.includes("rice") ||
    key.includes("basmati") ||
    key.includes("hashemi") ||
    key.includes("barberry")
  ) {
    return "jeweledRice";
  }
  return "herbKitchen";
}

const ALL_DISHES: FoodDishId[] = [
  "jeweledRice",
  "ghormehSabzi",
  "saffronChicken",
  "herbKitchen",
];

/**
 * Gallery for swipe UI — primary dish + two alternates.
 * Uses product.images when provided; otherwise builds from food photography.
 */
export function getProductGallery(
  category: string,
  slug = "",
  images?: string[] | null,
  primaryImage?: string | null,
): string[] {
  if (images && images.length > 0) {
    return images.filter(Boolean);
  }
  if (primaryImage && !primaryImage.endsWith("placeholder.svg")) {
    return [primaryImage];
  }
  const primary = dishForCategory(category, slug);
  const rest = ALL_DISHES.filter((d) => d !== primary);
  return [FOOD_IMAGES[primary], FOOD_IMAGES[rest[0]!], FOOD_IMAGES[rest[1]!]];
}

