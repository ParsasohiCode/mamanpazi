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
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-8">
          <div className="mb-10 h-12 w-48 animate-pulse rounded bg-limoo/10" />
          <ProductGridSkeleton />
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
