"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { getProductGallery } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

type Props = {
  accent: string;
  category: string;
  slug?: string;
  images?: string[];
  image?: string;
  className?: string;
  name?: string;
  sizes?: string;
};

/**
 * Product photo gallery — swipe on touch, plain chevrons + tiny dots for mouse.
 * Use on product detail only (shop grid shows a single still).
 */
export function ProductImageCarousel({
  accent,
  category,
  slug = "",
  images,
  image,
  className,
  name,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: Props) {
  const gallery = getProductGallery(category, slug, images, image);
  const multi = gallery.length > 1;
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => {
      const len = gallery.length;
      setIndex(((next % len) + len) % len);
    },
    [gallery.length],
  );

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null || !multi) return;
    const end = e.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 36) return;
    go(index + (delta < 0 ? 1 : -1));
  };

  const src = gallery[index] ?? gallery[0]!;

  return (
    <div
      className={cn("relative overflow-hidden bg-bg-cream", className)}
      role={name ? "img" : undefined}
      aria-label={name}
      aria-hidden={!name}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <BrandImage
        src={src}
        alt={name ?? ""}
        fill
        className="object-cover"
        sizes={sizes}
        priority
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          background: `linear-gradient(160deg, transparent 45%, ${accent})`,
        }}
      />

      {multi ? (
        <>
          {/* Plain chevrons — no circular chrome */}
          <button
            type="button"
            className="touch-exempt absolute start-2 top-1/2 z-[2] flex h-8 w-8 -translate-y-1/2 items-center justify-center text-bg-cream drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]"
            aria-label="Previous image"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              go(index - 1);
            }}
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2} />
          </button>
          <button
            type="button"
            className="touch-exempt absolute end-2 top-1/2 z-[2] flex h-8 w-8 -translate-y-1/2 items-center justify-center text-bg-cream drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]"
            aria-label="Next image"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              go(index + 1);
            }}
          >
            <ChevronRight className="h-6 w-6" strokeWidth={2} />
          </button>

          {/* Tiny pagination dots */}
          <div
            className="absolute inset-x-0 bottom-3 z-[2] flex justify-center gap-1.5"
            role="tablist"
            aria-label="Image"
          >
            {gallery.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Image ${i + 1}`}
                className={cn(
                  "touch-exempt h-1.5 w-1.5 min-h-0 min-w-0 rounded-full p-0 transition-colors",
                  i === index
                    ? "bg-bg-charcoal"
                    : "bg-bg-cream/80 ring-1 ring-bg-charcoal/15",
                )}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIndex(i);
                }}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
