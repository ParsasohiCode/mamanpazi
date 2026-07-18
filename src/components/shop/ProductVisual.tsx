"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { dishForCategory, FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

type Props = {
  accent: string;
  category: string;
  slug?: string;
  className?: string;
  name?: string;
  sizes?: string;
};

/** Food photography for product cards, cart, and PDP. */
export function ProductVisual({
  accent,
  category,
  slug = "",
  className,
  name,
  sizes = "(max-width: 768px) 50vw, 280px",
}: Props) {
  const dish = dishForCategory(category, slug);
  const src = FOOD_IMAGES[dish];

  return (
    <div
      className={cn("relative overflow-hidden bg-bg-cream", className)}
      role={name ? "img" : undefined}
      aria-label={name}
      aria-hidden={!name}
    >
      <BrandImage
        src={src}
        alt={name ?? ""}
        fill
        className="object-cover"
        sizes={sizes}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          background: `linear-gradient(160deg, transparent 45%, ${accent})`,
        }}
      />
    </div>
  );
}
