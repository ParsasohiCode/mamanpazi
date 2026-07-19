"use client";

import { ProductVisual } from "@/components/shop/ProductVisual";

type Props = {
  category: string;
  slug: string;
  accent: string;
  name: string;
  image?: string;
  className?: string;
};

/** Photo-based product media (3D viewer removed). */
export function ProductViewer({
  category,
  slug,
  accent,
  name,
  image,
  className,
}: Props) {
  return (
    <ProductVisual
      accent={accent}
      category={category}
      slug={slug}
      image={image}
      name={name}
      className={className}
    />
  );
}
