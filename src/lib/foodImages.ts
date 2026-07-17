export type FoodDishId =
  | "jeweledRice"
  | "ghormehSabzi"
  | "saffronChicken"
  | "herbKitchen";

export const FOOD_IMAGES: Record<FoodDishId, string> = {
  jeweledRice: "/images/food/jeweled-rice.svg",
  ghormehSabzi: "/images/food/ghormeh-sabzi.svg",
  saffronChicken: "/images/food/saffron-chicken.svg",
  herbKitchen: "/images/food/herb-kitchen.svg",
};

export const PRODUCT_PLACEHOLDER = "/images/products/placeholder.svg";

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
