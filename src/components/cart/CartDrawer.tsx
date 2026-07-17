"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useCartStore } from "@/stores/cartStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { EmptyCartIllustration } from "./EmptyCartIllustration";
import { ProductVisual } from "@/components/shop/ProductVisual";

export function CartDrawer() {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const undoRemove = useCartStore((s) => s.undoRemove);
  const setQuantity = useCartStore((s) => s.setQuantity);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  useFocusTrap(isOpen, panelRef);
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  function handleRemove(id: string) {
    removeItem(id);
    toast(t.cart.removed, {
      duration: 4500,
      style: { ["--toast-duration" as string]: "4500ms" },
      action: {
        label: t.cart.undo,
        onClick: () => undoRemove(),
      },
    });
  }

  const slideFrom = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.28 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg-charcoal/40 backdrop-blur-[2px]"
            aria-label={t.common.close}
            onClick={closeCart}
          />

          <motion.aside
            ref={panelRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={reduced ? { x: 0 } : { x: slideFrom }}
            animate={{ x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: slideFrom }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-bg-cream shadow-lift ${
              dir === "rtl" ? "left-0" : "right-0"
            }`}
          >
            <div
              className={`flex items-center justify-between border-b border-border/40 px-5 py-4 ${
                dir === "rtl" ? "flex-row-reverse" : ""
              }`}
            >
              <h2
                id="cart-drawer-title"
                className="font-display text-2xl text-bg-charcoal"
              >
                {t.cart.title}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
                aria-label={t.common.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
                  <EmptyCartIllustration />
                  <p className="font-display text-xl text-bg-charcoal">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="max-w-xs text-sm text-limoo/65">
                    {t.cart.emptyBody}
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-2 rounded-full bg-bg-charcoal px-5 py-2.5 text-sm text-bg-cream"
                  >
                    {t.cart.browseShop}
                  </Link>
                </div>
              ) : (
                <LayoutGroup>
                  <ul className="space-y-4">
                    <AnimatePresence initial={false} mode="popLayout">
                      {items.map((item) => (
                        <motion.li
                          key={item.id}
                          layout
                          initial={
                            reduced ? false : { opacity: 0, y: 12, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            reduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: dir === "rtl" ? -24 : 24, scale: 0.96 }
                          }
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className={`flex gap-3 rounded-2xl border border-border/30 bg-bg-cream p-2 ${
                            dir === "rtl" ? "flex-row-reverse" : ""
                          }`}
                        >
                          <ProductVisual
                            accent={item.accent ?? "#E2A227"}
                            category={item.category ?? ""}
                            slug={item.slug}
                            className="h-20 w-20 shrink-0 rounded-xl"
                          />
                          <div
                            className={`flex min-w-0 flex-1 flex-col ${
                              dir === "rtl" ? "items-end text-right" : "text-left"
                            }`}
                          >
                            <p className="truncate font-medium text-bg-charcoal">
                              {item.name[locale]}
                            </p>
                            {item.variant ? (
                              <p className="text-xs text-limoo/55">{item.variant}</p>
                            ) : null}
                            <p className="mt-0.5 text-sm tabular-nums text-limoo/80">
                              {formatPrice(item.price, locale)}
                            </p>

                            <div
                              className={`mt-auto flex items-center gap-2 pt-2 ${
                                dir === "rtl" ? "flex-row-reverse" : ""
                              }`}
                            >
                              <div className="flex items-center rounded-full border border-border/50">
                                <button
                                  type="button"
                                  className="flex h-8 w-8 items-center justify-center"
                                  aria-label={t.cart.decrease}
                                  onClick={() => {
                                    if (item.quantity <= 1) handleRemove(item.id);
                                    else setQuantity(item.id, item.quantity - 1);
                                  }}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <motion.span
                                  key={item.quantity}
                                  initial={reduced ? false : { scale: 0.8 }}
                                  animate={{ scale: 1 }}
                                  className="w-6 text-center text-xs tabular-nums"
                                >
                                  {item.quantity}
                                </motion.span>
                                <button
                                  type="button"
                                  className="flex h-8 w-8 items-center justify-center"
                                  aria-label={t.cart.increase}
                                  onClick={() =>
                                    setQuantity(item.id, item.quantity + 1)
                                  }
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemove(item.id)}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-sumac/80 hover:bg-sumac/10"
                                aria-label={t.cart.remove}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </LayoutGroup>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-border/40 px-5 py-5">
                <div
                  className={`mb-4 flex items-baseline justify-between ${
                    dir === "rtl" ? "flex-row-reverse" : ""
                  }`}
                >
                  <span className="text-sm text-limoo/65">{t.cart.subtotal}</span>
                  <span className="font-display text-2xl tabular-nums text-bg-charcoal">
                    {formatPrice(total, locale)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90"
                >
                  {t.cart.checkout}
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2 w-full py-2 text-sm text-limoo/60 hover:text-bg-charcoal"
                >
                  {t.cart.continueShopping}
                </button>
              </div>
            ) : null}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
