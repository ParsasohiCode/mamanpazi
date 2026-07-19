"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { Product, SortOption } from "@/types";
import { filterAndSortProducts } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useAdminStore } from "@/stores/adminStore";
import { AnimatedSelect } from "@/components/ui/animated-select";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { ProductGridSkeleton } from "./ProductSkeleton";
import { QuickViewModal } from "./QuickViewModal";
import { ShopCategoryScroller } from "./ShopCategoryScroller";

export function ShopCatalog() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const catalog = useAdminStore((s) => s.products);

  const category = searchParams.get("category") ?? "all";
  const sort = (searchParams.get("sort") as SortOption) || "featured";

  const [loading, setLoading] = useState(true);
  const [reveal, setReveal] = useState(true);
  const [quickView, setQuickView] = useState<Product | null>(null);

  useEffect(() => {
    setLoading(true);
    setReveal(true);
    const id = window.setTimeout(() => {
      setLoading(false);
      window.setTimeout(() => setReveal(false), reduced ? 200 : 700);
    }, reduced ? 120 : 450);
    return () => window.clearTimeout(id);
  }, [category, sort, reduced]);

  const list = useMemo(
    () => filterAndSortProducts({ category, sort, source: catalog }),
    [category, sort, catalog],
  );

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all" || (key === "sort" && value === "featured")) {
      if (key === "category" && value === "all") params.delete("category");
      else if (key === "sort" && value === "featured") params.delete("sort");
      else params.set(key, value);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const sortOptions = [
    { value: "featured", label: t.shop.sort.featured },
    { value: "price-asc", label: t.shop.sort.priceAsc },
    { value: "price-desc", label: t.shop.sort.priceDesc },
    { value: "name", label: t.shop.sort.name },
    { value: "rating", label: t.shop.sort.rating },
  ];

  return (
    <div className="relative min-h-[70svh] overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--peach) 42%, white) 0%, var(--bg-cream) 38%, color-mix(in srgb, var(--apricot) 12%, var(--bg-cream)) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 90% 8%, color-mix(in srgb, var(--saffron) 18%, transparent), transparent 42%), radial-gradient(ellipse at 8% 60%, color-mix(in srgb, var(--peach) 50%, transparent), transparent 45%)",
        }}
        aria-hidden
      />

      <div className="relative mf-page">
        <motion.header
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-saffron uppercase">
            {t.brand}
          </p>
          <h1 className="mt-2 font-display text-3xl text-bg-charcoal text-balance sm:text-4xl md:text-5xl">
            {t.shop.title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-limoo/70 sm:text-base">
            {t.shop.subtitle}
          </p>
        </motion.header>

        <div className="mt-8 sm:mt-10">
          <ShopCategoryScroller
            category={category}
            onSelect={(id) => setParam("category", id)}
          />

          <div
            className={cn(
              "mt-5 flex items-center justify-between gap-3 border-b border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] pb-4",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <p className="text-xs tabular-nums text-limoo/50">
              {loading
                ? t.shop.loading
                : t.shop.resultCount.replace("{count}", String(list.length))}
            </p>
            <AnimatedSelect
              label={t.shop.sortBy}
              value={sort}
              options={sortOptions}
              onChange={(v) => setParam("sort", v)}
              align={dir === "rtl" ? "start" : "end"}
              compact
            />
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          {loading ? (
            <ProductGridSkeleton />
          ) : list.length === 0 ? (
            <p
              className={`py-20 text-limoo/60 ${
                dir === "rtl" ? "text-right" : "text-left"
              }`}
            >
              {t.shop.empty}
            </p>
          ) : (
            <div className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
              {list.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  reveal={reveal}
                  onQuickView={setQuickView}
                />
              ))}
            </div>
          )}
        </div>

        <QuickViewModal
          product={quickView}
          onClose={() => setQuickView(null)}
        />
      </div>
    </div>
  );
}
