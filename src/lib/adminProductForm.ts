import type { ProductVariant, WeightUnit } from "@/types";

const UNITS: WeightUnit[] = ["g", "kg", "L", "pack"];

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

/** Shop/admin size label — packs are bare counts (2, 5); others keep unit suffix. */
export function formatVariantLabel(amount: number, unit: WeightUnit): string {
  if (!amount || amount <= 0) {
    if (unit === "pack") return "0";
    if (unit === "L") return "0L";
    if (unit === "kg") return "0kg";
    return "0g";
  }
  const w = Number.isInteger(amount) ? String(amount) : String(amount);
  if (unit === "pack") return w;
  return `${w}${unit}`;
}

/** Parse labels like "100g", "1kg", "0.5L", "250ml", "2-pack", or bare "2" (pack). */
export function parseVariantSize(label: string): {
  weight: number;
  unit: WeightUnit;
} {
  const trimmed = label.trim();
  const pack = trimmed.match(/^(\d+(?:\.\d+)?)\s*-?\s*packs?$/i);
  if (pack) return { weight: Number(pack[1]), unit: "pack" };

  const bare = trimmed.match(/^(\d+(?:\.\d+)?)$/);
  if (bare) return { weight: Number(bare[1]), unit: "pack" };

  const m = trimmed.match(/^(\d+(?:\.\d+)?)\s*(kg|g|ml|l)$/i);
  if (!m) return { weight: 0, unit: "g" };
  const raw = m[2]!.toLowerCase();
  if (raw === "ml") {
    return { weight: Number(m[1]) / 1000, unit: "L" };
  }
  const unit: WeightUnit = raw === "l" ? "L" : (raw as WeightUnit);
  if (!UNITS.includes(unit)) return { weight: Number(m[1]), unit: "g" };
  return { weight: Number(m[1]), unit };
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
