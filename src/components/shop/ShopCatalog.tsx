"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { Product, SortOption } from "@/types";
import {
  SHOP_CATEGORIES,
  filterAndSortProducts,
} from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useAdminStore } from "@/stores/adminStore";
import { AnimatedSelect } from "@/components/ui/animated-select";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { ProductGridSkeleton } from "./ProductSkeleton";
import { QuickViewModal } from "./QuickViewModal";

export function ShopCatalog() {
  const { t, locale, dir } = useLanguage();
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
      // Entrance animation only once per filter change — not when Quick View opens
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
    <div className="mf-page">
      <motion.header
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={dir === "rtl" ? "text-right" : "text-left"}
      >
        <p className="text-caption font-medium tracking-[0.2em] text-saffron uppercase">
          {t.brand}
        </p>
        <h1 className="mt-2 font-display text-bg-charcoal">
          {t.shop.title}
        </h1>
        <p className="mt-3 max-w-xl text-limoo/70">{t.shop.subtitle}</p>
      </motion.header>

      <div
        className={`mt-10 flex flex-col gap-4 border-b border-border/40 pb-5 lg:flex-row lg:items-center lg:justify-between ${
          dir === "rtl" ? "lg:flex-row-reverse" : ""
        }`}
      >
        <div className="min-w-0 flex-1 lg:min-w-0">
          <div
            className={cn(
              "-mx-1 flex gap-1.5 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              dir === "rtl" && "flex-row-reverse",
            )}
            role="tablist"
            aria-label={t.shop.filterBy}
          >
            {SHOP_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setParam("category", cat.id)}
                  className={`pressable relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs transition-colors sm:min-h-[var(--touch)] sm:px-3.5 sm:text-sm ${
                    active
                      ? "text-bg-charcoal"
                      : "text-limoo/65 hover:text-bg-charcoal active:text-bg-charcoal"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="shop-cat-pill"
                      className="absolute inset-0 rounded-full bg-saffron/25"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">
                    {locale === "fa" ? cat.fa : cat.en}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Swipe hint — mobile only */}
          <div
            className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-limoo/25 lg:hidden"
            aria-hidden
          />
        </div>

        <AnimatedSelect
          label={t.shop.sortBy}
          value={sort}
          options={sortOptions}
          onChange={(v) => setParam("sort", v)}
          align={dir === "rtl" ? "start" : "end"}
        />
      </div>

      <p
        className={`mt-4 text-xs tabular-nums text-limoo/50 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {loading
          ? t.shop.loading
          : t.shop.resultCount.replace("{count}", String(list.length))}
      </p>

      <div className="mt-8">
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
          <div className="grid grid-cols-3 items-stretch gap-x-2 gap-y-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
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
  );
}
