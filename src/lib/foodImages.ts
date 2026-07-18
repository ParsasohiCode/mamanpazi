export type FoodDishId =
  | "jeweledRice"
  | "ghormehSabzi"
  | "saffronChicken"
  | "herbKitchen";

export const FOOD_IMAGES: Record<FoodDishId, string> = {
  jeweledRice: "/images/food/jeweled-rice.png",
  ghormehSabzi: "/images/food/ghormeh-sabzi.png",
  saffronChicken: "/images/food/saffron-chicken.png",
  herbKitchen: "/images/food/herb-kitchen.png",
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

export const LANDING_DISHES: {
  id: FoodDishId;
  momentKey: "rice" | "ghormeh" | "chicken" | "herbs";
  shopHref: string;
}[] = [
  {
    id: "jeweledRice",
    momentKey: "rice",
    shopHref: "/shop?category=rice",
  },
  {
    id: "ghormehSabzi",
    momentKey: "ghormeh",
    shopHref: "/shop?category=spices",
  },
  {
    id: "saffronChicken",
    momentKey: "chicken",
    shopHref: "/shop?category=saffron",
  },
  {
    id: "herbKitchen",
    momentKey: "herbs",
    shopHref: "/shop?category=spices",
  },
];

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
): string[] {
  if (images && images.length > 0) {
    return images.filter(Boolean);
  }
  const primary = dishForCategory(category, slug);
  const rest = ALL_DISHES.filter((d) => d !== primary);
  return [FOOD_IMAGES[primary], FOOD_IMAGES[rest[0]!], FOOD_IMAGES[rest[1]!]];
}

