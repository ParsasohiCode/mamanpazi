"use client";

import { cn } from "@/lib/utils";

export function ProductSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse", className)}>
      <div className="aspect-[4/5] rounded-2xl bg-limoo/10" />
      <div className="mt-4 h-4 w-2/3 rounded bg-limoo/10" />
      <div className="mt-2 h-3 w-1/2 rounded bg-limoo/8" />
      <div className="mt-3 h-4 w-16 rounded bg-limoo/10" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
