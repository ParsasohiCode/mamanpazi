"use client";

import { cn } from "@/lib/utils";

export function ProductSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse overflow-hidden rounded-xl border border-border/40 sm:rounded-2xl",
        "bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white),var(--bg-cream))]",
        "shadow-[0_8px_24px_-10px_color-mix(in_srgb,var(--limoo)_18%,transparent)]",
        className,
      )}
    >
      <div className="aspect-square bg-limoo/10" />
      <div className="flex items-start justify-between gap-2 border-t border-border/30 px-2.5 py-2.5 sm:px-3.5 sm:py-3">
        <div className="h-3.5 w-3/5 rounded bg-limoo/10" />
        <div className="h-3.5 w-1/4 rounded bg-limoo/10" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
