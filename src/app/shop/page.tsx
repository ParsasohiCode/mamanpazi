import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { ProductGridSkeleton } from "@/components/shop/ProductSkeleton";

export const metadata: Metadata = {
  title: "Shop",
  description: "Persian pantry ingredients and homemade flavors — shipping across Canada.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mf-page">
          <div className="mb-8 h-10 w-44 animate-pulse rounded-lg bg-limoo/10 sm:mb-10 sm:h-12 sm:w-56" />
          <div className="mb-6 flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-[4.75rem] w-[4.75rem] shrink-0 animate-pulse rounded-full bg-limoo/10"
              />
            ))}
          </div>
          <ProductGridSkeleton />
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
