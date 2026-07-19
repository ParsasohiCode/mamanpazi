import { FOOD_IMAGES } from "@/lib/foodImages";
import type { AdminCategory, AdminProduct } from "@/types/admin";

const DEFAULT_CATEGORY_IMAGE: Record<string, string> = {
  saffron: FOOD_IMAGES.saffronChicken,
  rice: FOOD_IMAGES.jeweledRice,
  spices: FOOD_IMAGES.herbKitchen,
  sweets: FOOD_IMAGES.ghormehSabzi,
  pantry: FOOD_IMAGES.herbKitchen,
};

const DEFAULT_CATEGORY_NAME: Record<string, string> = {
  saffron: "Saffron",
  rice: "Rice",
  spices: "Spices & herbs",
  sweets: "Sweets",
  pantry: "Pantry",
};

export function categoryImageFor(id: string, fallback?: string) {
  return (
    fallback ||
    DEFAULT_CATEGORY_IMAGE[id] ||
    FOOD_IMAGES.herbKitchen
  );
}

export function slugifyCategory(name: string) {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return base || `cat-${Date.now()}`;
}

export function toAdminCategory(
  input: string | AdminCategory,
): AdminCategory {
  if (typeof input === "string") {
    const raw = input.trim();
    const id = slugifyCategory(raw);
    // Keep known shop ids stable when the string is already a slug.
    const knownId =
      raw.toLowerCase() in DEFAULT_CATEGORY_NAME
        ? raw.toLowerCase()
        : id;
    return {
      id: knownId,
      name: DEFAULT_CATEGORY_NAME[knownId] || raw || knownId,
      image: categoryImageFor(knownId),
    };
  }
  const id = input.id?.trim() || slugifyCategory(input.name);
  return {
    id,
    name:
      input.name.trim() ||
      DEFAULT_CATEGORY_NAME[id] ||
      id,
    image: input.image || categoryImageFor(id),
  };
}

export function mergeCategoryLists(
  ...lists: (AdminCategory | string)[][]
): AdminCategory[] {
  const map = new Map<string, AdminCategory>();
  for (const list of lists) {
    for (const item of list) {
      const cat = toAdminCategory(item);
      const prev = map.get(cat.id);
      map.set(cat.id, {
        ...prev,
        ...cat,
        image: cat.image || prev?.image || categoryImageFor(cat.id),
        name: cat.name || prev?.name || cat.id,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function categoriesFromProducts(
  products: AdminProduct[],
): AdminCategory[] {
  return products
    .map((p) => p.category.trim())
    .filter(Boolean)
    .map((id) => toAdminCategory(id));
}

export function normalizePersistedCategories(
  raw: unknown,
  products: AdminProduct[],
): AdminCategory[] {
  const defaults = [
    "saffron",
    "rice",
    "spices",
    "sweets",
    "pantry",
  ].map((id) => toAdminCategory(id));

  let parsed: (string | AdminCategory)[] = [];
  if (Array.isArray(raw)) {
    parsed = raw as (string | AdminCategory)[];
  }

  return mergeCategoryLists(defaults, parsed.map(toAdminCategory), categoriesFromProducts(products));
}
