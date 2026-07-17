"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useCartStore } from "@/stores/cartStore";
import { notify } from "@/lib/notify";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { ProductVisual } from "./ProductVisual";
import { ProductPrice } from "./ProductPrice";
import { RatingStars } from "./RatingStars";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export function QuickViewModal({ product, onClose }: Props) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const panelRef = useRef<HTMLDivElement>(null);
  const open = Boolean(product);

  const [variant, setVariant] = useState("");
  const [qty, setQty] = useState(1);

  useFocusTrap(open, panelRef);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!product) return;
    setVariant(product.variants[0] ?? "");
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function handleAdd() {
    if (!product || !product.inStock) return;
    addItem(
      {
        id: `${product.id}:${variant}`,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        variant,
        accent: product.accent,
        category: product.category,
      },
      qty,
    );
    notify("cart-add", product.name[locale], {
      description: t.shop.addedToCart,
      action: {
        label: t.cart.viewCart,
        onClick: () => openCart(),
      },
    });
    onClose();
  }

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.28 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg-charcoal/45 backdrop-blur-[2px]"
            aria-label={t.common.close}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            initial={
              reduced
                ? { opacity: 1 }
                : { opacity: 0, y: 40, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-bg-cream shadow-lift sm:rounded-3xl ${
              dir === "rtl" ? "sm:flex-row-reverse" : "sm:flex-row"
            }`}
            data-lenis-prevent
          >
            <ProductVisual
              accent={product.accent}
              category={product.category}
              slug={product.slug}
              name={product.name[locale]}
              className="h-48 w-full shrink-0 sm:h-auto sm:w-[44%]"
            />

            <div
              className={`flex flex-1 flex-col overflow-y-auto p-6 md:p-8 ${
                dir === "rtl" ? "text-right" : "text-left"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-saffron uppercase">
                    {product.category}
                  </p>
                  <h2
                    id="quick-view-title"
                    className="mt-1 font-display text-3xl text-bg-charcoal"
                  >
                    {product.name[locale]}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-muted"
                  aria-label={t.common.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-limoo/75">
                {product.description[locale]}
              </p>
              {product.rating ? (
                <div className="mt-3">
                  <RatingStars
                    value={product.rating.average}
                    count={product.rating.count}
                    className={dir === "rtl" ? "justify-end" : "justify-start"}
                  />
                </div>
              ) : null}
              <ProductPrice
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                locale={locale}
                className="mt-4"
              />

              {product.variants.length > 0 ? (
                <div className="mt-6">
                  <p className="mb-2 text-xs font-medium tracking-wide text-limoo/60 uppercase">
                    {t.shop.variant}
                  </p>
                  <div
                    className={`flex flex-wrap gap-2 ${
                      dir === "rtl" ? "flex-row-reverse justify-end" : ""
                    }`}
                  >
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVariant(v)}
                        className={`pressable rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                          variant === v
                            ? "bg-bg-charcoal text-bg-cream"
                            : "bg-muted text-limoo hover:bg-limoo/15"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div
                className={`mt-6 flex items-center gap-4 ${
                  dir === "rtl" ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex items-center rounded-full border border-border/60 bg-bg-cream">
                  <button
                    type="button"
                    className="pressable flex h-10 w-10 items-center justify-center text-limoo hover:text-bg-charcoal"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label={t.cart.decrease}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    className="pressable flex h-10 w-10 items-center justify-center text-limoo hover:text-bg-charcoal"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label={t.cart.increase}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAdd}
                  className="pressable h-11 flex-1 rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {product.inStock ? t.shop.addToCart : t.shop.outOfStock}
                </button>
              </div>

              <Link
                href={`/shop/${product.slug}`}
                onClick={onClose}
                className="mt-4 text-sm text-saffron hover:underline"
              >
                {t.shop.viewDetails}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
