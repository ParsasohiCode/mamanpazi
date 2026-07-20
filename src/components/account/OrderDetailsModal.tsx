"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import type { PlacedOrder } from "@/stores/checkoutStore";
import { cn } from "@/lib/utils";
import { ProductVisual } from "@/components/shop/ProductVisual";

type Props = {
  order: PlacedOrder | null;
  onClose: () => void;
};

export function OrderDetailsModal({ order, onClose }: Props) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const open = Boolean(order);

  useFocusTrap(open, panelRef);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {order ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.12 : 0.22 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg-charcoal/45 backdrop-blur-[2px]"
            aria-label={t.common.close}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-details-title"
            className={cn(
              "relative z-10 flex max-h-[min(92dvh,40rem)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border/40 bg-bg-cream shadow-lift sm:rounded-3xl",
              dir === "rtl" && "text-right",
            )}
            initial={
              reduced
                ? false
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className={cn(
                "flex shrink-0 items-start justify-between gap-3 border-b border-border/30 px-5 py-4",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <div>
                <h2
                  id="order-details-title"
                  className="font-display text-xl text-bg-charcoal"
                >
                  {t.account.orderDetailsTitle}
                </h2>
                <p className="mt-1 text-sm tabular-nums text-limoo/55">
                  {order.id} ·{" "}
                  {new Date(order.createdAt).toLocaleString(
                    locale === "fa" ? "fa-IR" : "en-CA",
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-limoo/70 hover:bg-muted"
                aria-label={t.common.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className={cn(
                      "flex gap-3",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    <ProductVisual
                      accent={item.accent ?? "#E2A227"}
                      category={item.category ?? ""}
                      slug={item.slug}
                      image={item.image}
                      className="h-14 w-14 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-bg-charcoal">
                        {item.name[locale]}
                      </p>
                      {item.variant ? (
                        <p className="text-xs text-limoo/55">{item.variant}</p>
                      ) : null}
                      <p className="mt-0.5 text-xs tabular-nums text-limoo/60">
                        ×{item.quantity} ·{" "}
                        {formatPrice(item.price * item.quantity, locale)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2 border-t border-border/30 pt-4 text-sm">
                <Row
                  dir={dir}
                  label={t.account.orderSubtotal}
                  value={formatPrice(order.subtotal, locale)}
                />
                <Row
                  dir={dir}
                  label={t.account.orderShipping}
                  value={formatPrice(order.shipping, locale)}
                />
                <Row
                  dir={dir}
                  label={t.account.orderTotal}
                  value={formatPrice(order.total, locale)}
                  strong
                />
              </div>

              {order.shippingInfo ? (
                <div className="mt-5 rounded-2xl bg-peach/35 px-4 py-3 text-sm">
                  <p className="text-xs font-medium tracking-wide text-limoo/55 uppercase">
                    {t.account.orderShippedTo}
                  </p>
                  <p className="mt-1.5 font-medium text-bg-charcoal">
                    {order.shippingInfo.fullName}
                  </p>
                  <p className="mt-0.5 text-limoo/70">
                    {order.shippingInfo.address}
                  </p>
                  <p className="text-limoo/70">
                    {order.shippingInfo.city}, {order.shippingInfo.province}{" "}
                    {order.shippingInfo.postalCode}
                  </p>
                  {order.shippingInfo.orderNote?.trim() ? (
                    <div className="mt-3 border-t border-border/30 pt-3">
                      <p className="text-xs font-medium tracking-wide text-limoo/55 uppercase">
                        {t.checkout.orderNote}
                      </p>
                      <p className="mt-1 leading-relaxed text-bg-charcoal">
                        {order.shippingInfo.orderNote}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div
                className={cn(
                  "mt-4 grid gap-3 sm:grid-cols-2",
                  dir === "rtl" && "text-right",
                )}
              >
                <div className="rounded-2xl border border-border/30 px-4 py-3 text-sm">
                  <p className="text-xs font-medium text-limoo/55 uppercase">
                    {t.account.orderDelivery}
                  </p>
                  <p className="mt-1 capitalize text-bg-charcoal">
                    {order.delivery?.method ?? "—"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/30 px-4 py-3 text-sm">
                  <p className="text-xs font-medium text-limoo/55 uppercase">
                    {t.account.orderPayment}
                  </p>
                  <p className="mt-1 text-bg-charcoal">
                    {order.payment?.method === "paypal"
                      ? t.checkout.methods.paypal
                      : order.payment?.method === "mastercard"
                        ? t.checkout.methods.mastercard
                        : order.payment?.method === "visa"
                          ? t.checkout.methods.visa
                          : null}
                    {order.payment?.method !== "paypal" &&
                    order.payment?.last4
                      ? ` · •••• ${order.payment.last4}`
                      : ""}
                    {order.payment?.method !== "paypal" &&
                    order.payment?.cardName
                      ? ` · ${order.payment.cardName}`
                      : ""}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Row({
  dir,
  label,
  value,
  strong,
}: {
  dir: "ltr" | "rtl";
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex justify-between gap-3 tabular-nums",
        dir === "rtl" && "flex-row-reverse",
        strong && "font-medium text-bg-charcoal",
      )}
    >
      <span className={strong ? undefined : "text-limoo/60"}>{label}</span>
      <span>{value}</span>
    </div>
  );
}
