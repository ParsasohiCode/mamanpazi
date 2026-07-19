"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { dishForCategory, FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

type Props = {
  accent: string;
  category: string;
  slug?: string;
  /** Custom product photo (admin upload / catalog). Falls back to food photography. */
  image?: string;
  className?: string;
  name?: string;
  sizes?: string;
};

function isCustomImage(src?: string) {
  return Boolean(src && !src.endsWith("placeholder.svg"));
}

/** Food photography for product cards, cart, and PDP. */
export function ProductVisual({
  accent,
  category,
  slug = "",
  image,
  className,
  name,
  sizes = "(max-width: 768px) 50vw, 280px",
}: Props) {
  const dish = dishForCategory(category, slug);
  const src = isCustomImage(image) ? image! : FOOD_IMAGES[dish];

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
