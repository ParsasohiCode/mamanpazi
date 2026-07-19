"use client";

import { cn } from "@/lib/utils";

export function ProductSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse overflow-hidden rounded-xl sm:rounded-2xl",
        "border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)]",
        "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_92%,white))]",
        "shadow-[0_8px_24px_-10px_color-mix(in_srgb,var(--limoo)_16%,transparent)]",
        className,
      )}
    >
      <div className="aspect-square bg-limoo/10" />
      <div className="flex flex-col gap-1.5 px-2.5 pt-2.5 pb-3.5 sm:px-3.5 sm:pb-4">
        <div className="h-3.5 w-4/5 rounded bg-limoo/10" />
        <div className="h-2.5 w-full rounded bg-limoo/8" />
        <div className="h-2.5 w-3/5 rounded bg-limoo/8" />
        <div className="mt-0.5 h-3.5 w-1/3 rounded bg-limoo/10" />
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
