import type { Product, ProductVariant } from "@/types";

/** Normalize legacy string[] variants or missing data into full ProductVariant[]. */
export function getProductVariants(product: Product): ProductVariant[] {
  const raw = product.variants as unknown;
  if (!Array.isArray(raw) || raw.length === 0) {
    return [
      {
        id: "default",
        label: "Standard",
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        inStock: product.inStock !== false,
      },
    ];
  }

  if (typeof raw[0] === "string") {
    return (raw as string[]).map((label) => ({
      id: label.toLowerCase().replace(/\s+/g, "-"),
      label,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      inStock: product.inStock !== false,
    }));
  }

  return raw as ProductVariant[];
}

export function getDefaultVariant(product: Product): ProductVariant {
  const variants = getProductVariants(product);
  return variants.find((v) => v.inStock) ?? variants[0]!;
}

export function findVariant(
  product: Product,
  variantIdOrLabel: string,
): ProductVariant | undefined {
  const variants = getProductVariants(product);
  return (
    variants.find((v) => v.id === variantIdOrLabel) ??
    variants.find((v) => v.label === variantIdOrLabel)
  );
}

export function productHasAnyStock(product: Product): boolean {
  return getProductVariants(product).some((v) => v.inStock);
}
