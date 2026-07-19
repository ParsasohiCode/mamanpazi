"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { notify } from "@/lib/notify";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/checkoutSchema";
import { useCartStore } from "@/stores/cartStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { EmptyCartIllustration } from "./EmptyCartIllustration";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { QuantityStepper } from "@/components/shop/QuantityStepper";
import { cn } from "@/lib/utils";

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
    notify("cart-remove", t.cart.removed, {
      duration: 4500,
      action: {
        label: t.cart.undo,
        onClick: () => undoRemove(),
      },
    });
  }

  /* Cart on the end side: right in LTR, left in RTL (menu owns the start). */
  const fromEnd = dir === "rtl";
  const slideFrom = fromEnd ? "-100%" : "100%";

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

            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={reduced ? { x: 0 } : { x: slideFrom }}
            animate={{ x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: slideFrom }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={cn(
              "absolute inset-y-0 flex h-full w-full max-w-md flex-col bg-bg-cream shadow-lift",
              fromEnd ? "left-0" : "right-0",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b border-border/40 px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))]",
                dir === "rtl" && "flex-row-reverse",
              )}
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
                className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-muted"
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
                    className="mt-2 inline-flex min-h-11 items-center rounded-full bg-bg-charcoal px-5 text-sm text-bg-cream"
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
                              : { opacity: 0, x: 24, scale: 0.96 }
                          }
                          transition={{
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={cn(
                            "flex gap-3 rounded-2xl border border-border/30 bg-bg-cream p-2",
                            dir === "rtl" && "flex-row-reverse",
                          )}
                        >
                          <Link
                            href={`/shop/${item.slug}`}
                            onClick={closeCart}
                            className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                            aria-label={item.name[locale]}
                          >
                            <ProductVisual
                              accent={item.accent ?? "#E2A227"}
                              category={item.category ?? ""}
                              slug={item.slug}
                              image={item.image}
                              className="h-20 w-20 rounded-xl"
                              sizes="80px"
                            />
                          </Link>
                          <div
                            className={cn(
                              "flex min-w-0 flex-1 flex-col",
                              dir === "rtl"
                                ? "items-end text-right"
                                : "text-left",
                            )}
                          >
                            <Link
                              href={`/shop/${item.slug}`}
                              onClick={closeCart}
                              className="truncate font-medium text-bg-charcoal transition-colors hover:text-saffron focus-visible:outline-none focus-visible:underline"
                            >
                              {item.name[locale]}
                            </Link>
                            {item.variant ? (
                              <p className="text-xs text-limoo/55">
                                {item.variant}
                              </p>
                            ) : null}
                            <p className="mt-0.5 text-sm tabular-nums text-limoo/80">
                              {formatPrice(item.price, locale)}
                            </p>

                            <div
                              className={cn(
                                "mt-auto flex items-center gap-2 pt-2",
                                dir === "rtl" && "flex-row-reverse",
                              )}
                            >
                              <QuantityStepper
                                value={item.quantity}
                                size="sm"
                                min={0}
                                decreaseLabel={t.cart.decrease}
                                increaseLabel={t.cart.increase}
                                onChange={(next) => {
                                  if (next <= 0) handleRemove(item.id);
                                  else setQuantity(item.id, next);
                                }}
                              />
                              <button
                                type="button"
                                onClick={() => handleRemove(item.id)}
                                className="flex h-10 w-10 items-center justify-center rounded-full text-sumac/80 hover:bg-sumac/10"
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
              <div className="safe-pb border-t border-border/40 px-5 py-5">
                <div
                  className={cn(
                    "mb-3 flex items-baseline justify-between",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <span className="text-sm text-limoo/65">{t.cart.subtotal}</span>
                  <span className="font-display text-2xl tabular-nums text-bg-charcoal">
                    {formatPrice(total, locale)}
                  </span>
                </div>

                <p
                  className={cn(
                    "mb-4 rounded-xl px-3 py-2 text-xs leading-snug sm:text-[0.8125rem]",
                    total >= FREE_SHIPPING_THRESHOLD
                      ? "bg-pistachio/15 text-pistachio"
                      : "bg-saffron/15 text-limoo/80",
                    dir === "rtl" && "text-right",
                  )}
                >
                  {total >= FREE_SHIPPING_THRESHOLD
                    ? t.cart.freeDeliveryUnlocked
                    : t.cart.freeDeliveryProgress.replace(
                        "{amount}",
                        formatPrice(FREE_SHIPPING_THRESHOLD - total, locale),
                      )}
                </p>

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
                  className="mt-2 flex min-h-11 w-full items-center justify-center text-sm text-limoo/60 hover:text-bg-charcoal"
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
