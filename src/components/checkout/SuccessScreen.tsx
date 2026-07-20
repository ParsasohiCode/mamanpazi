"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import type { PlacedOrder } from "@/stores/checkoutStore";

type Props = {
  order: PlacedOrder;
  onContinue: () => void;
};

export function SuccessScreen({ order, onContinue }: Props) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();

  return (
    <div className={`py-6 text-center ${dir === "rtl" ? "" : ""}`}>
      <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full bg-pistachio/20"
          initial={reduced ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          className="relative z-10"
        >
          <motion.circle
            cx="28"
            cy="28"
            r="24"
            stroke="#7C8B5E"
            strokeWidth="2.5"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M16 28.5 L24 36.5 L40 19.5"
            stroke="#7C8B5E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.svg>
      </div>

      <motion.h2
        className="font-display text-3xl text-bg-charcoal md:text-4xl"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.55 }}
      >
        {t.checkout.successTitle}
      </motion.h2>
      <motion.p
        className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-limoo/70"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.55 }}
      >
        {t.checkout.successBody}
      </motion.p>

      <motion.div
        className="mx-auto mt-8 max-w-sm rounded-2xl border border-border/40 bg-muted/40 px-5 py-4 text-sm"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.55 }}
      >
        <div
          className={`flex justify-between tabular-nums ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          <span className="text-limoo/60">{t.checkout.orderId}</span>
          <span className="font-medium text-bg-charcoal">{order.id}</span>
        </div>
        <div
          className={`mt-2 flex justify-between tabular-nums ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          <span className="text-limoo/60">{t.checkout.total}</span>
          <span className="font-medium text-bg-charcoal">
            {formatPrice(order.total, locale)}
          </span>
        </div>
        <div
          className={`mt-2 flex justify-between ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          <span className="text-limoo/60">{t.checkout.shipTo}</span>
          <span className="text-bg-charcoal">
            {order.shippingInfo.city}, {order.shippingInfo.province}
          </span>
        </div>
        {order.shippingInfo.orderNote?.trim() ? (
          <div
            className={`mt-3 border-t border-border/40 pt-3 ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            <p className="text-xs text-limoo/55">{t.checkout.orderNote}</p>
            <p className="mt-1 text-sm leading-relaxed text-bg-charcoal">
              {order.shippingInfo.orderNote}
            </p>
          </div>
        ) : null}
      </motion.div>

      <div
        className={`mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:flex-row ${
          dir === "rtl" ? "sm:flex-row-reverse" : ""
        }`}
      >
        <Link
          href="/shop"
          onClick={onContinue}
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-bg-charcoal text-sm text-bg-cream"
        >
          {t.cart.continueShopping}
        </Link>
        <Link
          href="/"
          onClick={onContinue}
          className="flex h-12 flex-1 items-center justify-center rounded-full border border-border/70 text-sm text-limoo"
        >
          {t.nav.home}
        </Link>
      </div>
    </div>
  );
}
