"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo } from "react";
import {
  FREE_SHIPPING_THRESHOLD,
  shippingCostFor,
  type DeliveryForm,
  type PaymentForm,
  type ShippingForm,
} from "@/lib/checkoutSchema";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useCartStore } from "@/stores/cartStore";
import { useCheckoutStore } from "@/stores/checkoutStore";
import { CheckoutProgress } from "./CheckoutProgress";
import { DeliveryStep } from "./DeliveryStep";
import { PaymentStep } from "./PaymentStep";
import { ShippingStep } from "./ShippingStep";
import { SuccessScreen } from "./SuccessScreen";
import { withRequest } from "@/stores/uiStore";
import { notifyOrderPlaced } from "@/lib/notify";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { usePersistHydrated } from "@/hooks/usePersistHydrated";

function makeOrderId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `MP-${n}`;
}

export function CheckoutFlow() {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const {
    step,
    setStep,
    shipping,
    delivery,
    payment,
    lastOrder,
    setShipping,
    setDelivery,
    setPayment,
    placeOrder,
    resetCheckout,
  } = useCheckoutStore();

  const ready = usePersistHydrated([
    useCartStore.persist,
    useCheckoutStore.persist,
  ]);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );
  const shippingCost = delivery
    ? shippingCostFor(delivery.method, subtotal)
    : 0;
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const total = subtotal + (step >= 1 && delivery ? shippingCost : 0);

  function onShipping(data: ShippingForm) {
    setShipping(data);
    setStep(1);
  }

  function onDelivery(data: DeliveryForm) {
    setDelivery(data);
    setStep(2);
  }

  async function onPayment(data: PaymentForm) {
    if (!shipping || !delivery) return;
    await withRequest(
      t.common.working,
      async () => {
        setPayment(data);
        const ship = shippingCostFor(delivery.method, subtotal);
        const order = {
          id: makeOrderId(),
          createdAt: new Date().toISOString(),
          items: [...items],
          subtotal,
          shipping: ship,
          total: subtotal + ship,
          shippingInfo: shipping,
          delivery,
          payment: {
            cardName: data.cardName,
            last4: data.cardNumber.replace(/\s+/g, "").slice(-4),
          },
        };
        placeOrder(order);
        clearCart();
        notifyOrderPlaced(
          locale === "fa"
            ? `سفارش ${order.id} ثبت شد`
            : `Order ${order.id} placed`,
        );
      },
      "circle",
      1100,
    );
  }

  if (!ready) {
    return (
      <div className="mf-page py-32">
        <div className="h-10 w-48 animate-pulse rounded bg-limoo/10" />
      </div>
    );
  }

  // Success step
  if (step >= 3 && lastOrder) {
    return (
      <div className="mf-container-narrow pt-site-header pb-[clamp(4rem,8vw,8rem)]">
        <CheckoutProgress current={3} />
        <div className="mt-10">
          <SuccessScreen
            order={lastOrder}
            onContinue={() => {
              resetCheckout();
            }}
          />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mf-container-narrow relative overflow-x-clip py-28 text-center sm:py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 50% 20%, color-mix(in srgb, var(--peach) 55%, transparent), transparent 55%)",
          }}
          aria-hidden
        />
        <h1 className="relative font-display text-3xl text-bg-charcoal sm:text-4xl">
          {t.cart.emptyTitle}
        </h1>
        <p className="relative mt-3 text-sm text-limoo/65 sm:text-base">
          {t.checkout.emptyCart}
        </p>
        <Link
          href="/shop"
          className="pressable relative mt-8 inline-flex min-h-12 items-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90"
        >
          {t.cart.browseShop}
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-[70svh] overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--peach) 35%, white) 0%, var(--bg-cream) 40%, color-mix(in srgb, var(--apricot) 10%, var(--bg-cream)) 100%)",
        }}
        aria-hidden
      />
      <div className="relative mf-page">
      <header className={dir === "rtl" ? "text-right" : "text-left"}>
        <h1 className="font-display text-3xl text-bg-charcoal sm:text-4xl md:text-5xl">
          {t.checkout.title}
        </h1>
        <p className="mt-2 text-sm text-limoo/60">{t.checkout.subtitle}</p>
      </header>

      <div className="mt-8">
        <CheckoutProgress current={step} />
      </div>

      <div
        className={`mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 ${
          dir === "rtl" ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduced ? false : { opacity: 0, x: dir === "rtl" ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: dir === "rtl" ? 24 : -24 }
              }
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 ? (
                <ShippingStep
                  defaultValues={shipping ?? undefined}
                  onSubmit={onShipping}
                />
              ) : null}
              {step === 1 ? (
                <DeliveryStep
                  defaultValues={delivery ?? undefined}
                  onSubmit={onDelivery}
                  onBack={() => setStep(0)}
                />
              ) : null}
              {step === 2 ? (
                <PaymentStep
                  defaultValues={payment ?? undefined}
                  onSubmit={onPayment}
                  onBack={() => setStep(1)}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="h-fit rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))] p-5 shadow-[0_12px_32px_-14px_color-mix(in_srgb,var(--limoo)_18%,transparent)] md:p-6 lg:sticky lg:top-28">
          <h2
            className={`text-lg font-medium text-bg-charcoal sm:text-xl ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            {t.checkout.orderSummary}
          </h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className={`flex gap-3 ${
                  dir === "rtl" ? "flex-row-reverse text-right" : ""
                }`}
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
                  <p className="text-xs text-limoo/55">
                    {item.variant ? `${item.variant} · ` : ""}×{item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-sm tabular-nums text-bg-charcoal">
                  {formatPrice(item.price * item.quantity, locale)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-border/40 pt-4 text-sm">
            <div
              className={`flex justify-between tabular-nums ${
                dir === "rtl" ? "flex-row-reverse" : ""
              }`}
            >
              <span className="text-limoo/60">{t.cart.subtotal}</span>
              <span>{formatPrice(subtotal, locale)}</span>
            </div>
            <div
              className={`flex justify-between tabular-nums ${
                dir === "rtl" ? "flex-row-reverse" : ""
              }`}
            >
              <span className="text-limoo/60">{t.checkout.shipping}</span>
              <span
                className={
                  qualifiesFreeShipping && delivery ? "font-medium text-pistachio" : ""
                }
              >
                {delivery
                  ? qualifiesFreeShipping
                    ? t.checkout.shippingFree
                    : formatPrice(shippingCost, locale)
                  : t.checkout.shippingPending}
              </span>
            </div>
            {!delivery ? (
              <p
                className={`text-xs leading-snug ${
                  qualifiesFreeShipping ? "text-pistachio" : "text-limoo/55"
                } ${dir === "rtl" ? "text-right" : "text-left"}`}
              >
                {qualifiesFreeShipping
                  ? t.cart.freeDeliveryUnlocked
                  : t.cart.freeDeliveryThreshold}
              </p>
            ) : null}
            <div
              className={`flex justify-between pt-2 text-base font-medium tabular-nums ${
                dir === "rtl" ? "flex-row-reverse" : ""
              }`}
            >
              <span>{t.checkout.total}</span>
              <span className="font-display text-xl">
                {formatPrice(
                  delivery ? total : subtotal,
                  locale,
                )}
              </span>
            </div>
          </div>
        </aside>
      </div>
      </div>
    </div>
  );
}
