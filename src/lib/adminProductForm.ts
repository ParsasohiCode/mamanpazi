import type { ProductVariant, WeightUnit } from "@/types";

/** Keep only digits and at most one decimal point; never negative. */
export function sanitizePositiveDecimal(raw: string): string {
  const cleaned = raw.replace(/[^\d.]/g, "");
  const [head, ...rest] = cleaned.split(".");
  if (rest.length === 0) return head ?? "";
  return `${head ?? ""}.${rest.join("").replace(/\./g, "")}`;
}

export function parsePositiveDecimal(raw: string): number {
  if (!raw.trim()) return 0;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

export function formatVariantLabel(weight: number, unit: WeightUnit): string {
  if (!weight || weight <= 0) return unit === "kg" ? "0kg" : "0g";
  const w = Number.isInteger(weight) ? String(weight) : String(weight);
  return `${w}${unit}`;
}

/** Parse legacy labels like "100g" / "1kg" into weight + unit. */
export function parseVariantSize(label: string): {
  weight: number;
  unit: WeightUnit;
} {
  const m = label.trim().match(/^(\d+(?:\.\d+)?)\s*(kg|g)$/i);
  if (!m) return { weight: 0, unit: "g" };
  return {
    weight: Number(m[1]),
    unit: m[2]!.toLowerCase() as WeightUnit,
  };
}

export function normalizeVariant(v: ProductVariant): ProductVariant {
  const parsed = parseVariantSize(v.label);
  const weight = v.weight && v.weight > 0 ? v.weight : parsed.weight;
  const unit = v.unit ?? parsed.unit;
  return {
    ...v,
    weight,
    unit,
    label: weight > 0 ? formatVariantLabel(weight, unit) : v.label,
    price: Math.max(0, v.price),
  };
}

export function cheapestVariantPrice(variants: ProductVariant[]): number {
  if (variants.length === 0) return 0;
  const stocked = variants.filter((v) => v.inStock);
  const pool = stocked.length > 0 ? stocked : variants;
  return Math.min(...pool.map((v) => Math.max(0, v.price)));
}
