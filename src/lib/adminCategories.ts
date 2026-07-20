import { FOOD_IMAGES } from "@/lib/foodImages";
import type { AdminCategory, AdminProduct } from "@/types/admin";

/** Seed / default shop categories — keep in sync with ProductCategory. */
export const DEFAULT_CATEGORY_IDS = [
  "dishes",
  "fresh-herbs",
  "desserts",
  "jam",
  "pickles-torshi",
  "syrup",
] as const;

const OBSOLETE_CATEGORY_IDS = new Set([
  "saffron",
  "rice",
  "spices",
  "sweets",
  "pantry",
]);

/** Map legacy product category ids → current ones. */
export const LEGACY_CATEGORY_MAP: Record<string, string> = {
  saffron: "fresh-herbs",
  rice: "dishes",
  spices: "fresh-herbs",
  sweets: "desserts",
  pantry: "syrup",
};

const DEFAULT_CATEGORY_IMAGE: Record<string, string> = {
  dishes: FOOD_IMAGES.ghormehSabzi,
  "fresh-herbs": FOOD_IMAGES.herbKitchen,
  desserts: FOOD_IMAGES.saffronChicken,
  jam: "/images/food/5970818348008279689.jpg",
  "pickles-torshi": FOOD_IMAGES.herbKitchen,
  syrup: FOOD_IMAGES.jeweledRice,
};

const DEFAULT_CATEGORY_NAME: Record<string, string> = {
  dishes: "Dishes",
  "fresh-herbs": "Fresh herbs",
  desserts: "Desserts",
  jam: "Jam",
  "pickles-torshi": "Pickles / Torshi",
  syrup: "Syrup",
};

export function migrateCategoryId(id: string): string {
  const key = id.trim().toLowerCase();
  return LEGACY_CATEGORY_MAP[key] ?? key;
}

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
    const migrated = migrateCategoryId(raw);
    const id = slugifyCategory(migrated);
    // Keep known shop ids stable when the string is already a slug.
    const knownId =
      migrated.toLowerCase() in DEFAULT_CATEGORY_NAME
        ? migrated.toLowerCase()
        : id;
    return {
      id: knownId,
      name: DEFAULT_CATEGORY_NAME[knownId] || raw || knownId,
      image: categoryImageFor(knownId),
    };
  }
  const migratedId = migrateCategoryId(input.id?.trim() || slugifyCategory(input.name));
  const id = migratedId;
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
      if (OBSOLETE_CATEGORY_IDS.has(cat.id)) continue;
      const prev = map.get(cat.id);
      map.set(cat.id, {
        ...prev,
        ...cat,
        image: cat.image || prev?.image || categoryImageFor(cat.id),
        name: DEFAULT_CATEGORY_NAME[cat.id] || cat.name || prev?.name || cat.id,
      });
    }
  }
  const order = new Map(
    DEFAULT_CATEGORY_IDS.map((id, i) => [id, i] as const),
  );
  return [...map.values()].sort((a, b) => {
    const ai = order.get(a.id as (typeof DEFAULT_CATEGORY_IDS)[number]);
    const bi = order.get(b.id as (typeof DEFAULT_CATEGORY_IDS)[number]);
    if (ai != null && bi != null) return ai - bi;
    if (ai != null) return -1;
    if (bi != null) return 1;
    return a.name.localeCompare(b.name);
  });
}

export function categoriesFromProducts(
  products: AdminProduct[],
): AdminCategory[] {
  return products
    .map((p) => migrateCategoryId(p.category.trim()))
    .filter(Boolean)
    .map((id) => toAdminCategory(id));
}

export function normalizePersistedCategories(
  raw: unknown,
  products: AdminProduct[],
): AdminCategory[] {
  const defaults = DEFAULT_CATEGORY_IDS.map((id) => toAdminCategory(id));

  let parsed: (string | AdminCategory)[] = [];
  if (Array.isArray(raw)) {
    parsed = raw as (string | AdminCategory)[];
  }

  return mergeCategoryLists(
    defaults,
    parsed.map(toAdminCategory),
    categoriesFromProducts(products),
  );
}
