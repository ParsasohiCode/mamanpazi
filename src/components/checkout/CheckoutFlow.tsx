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
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useCartStore } from "@/stores/cartStore";
import { useCheckoutStore } from "@/stores/checkoutStore";
import { CheckoutMissedItems } from "./CheckoutMissedItems";
import { CheckoutOrderSummary } from "./CheckoutOrderSummary";
import { CheckoutProgress } from "./CheckoutProgress";
import { CheckoutStickyBar } from "./CheckoutStickyBar";
import { DeliveryStep } from "./DeliveryStep";
import { PaymentStep } from "./PaymentStep";
import { ShippingStep } from "./ShippingStep";
import { SuccessScreen } from "./SuccessScreen";
import { withRequest } from "@/stores/uiStore";
import { notifyOrderPlaced } from "@/lib/notify";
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
  const stickyTotal = delivery ? total : subtotal;

  const summaryProps = {
    items,
    subtotal,
    shippingCost,
    total,
    hasDelivery: Boolean(delivery),
    qualifiesFreeShipping,
  };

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
            method: data.method,
            cardName:
              data.method === "paypal"
                ? "PayPal"
                : (data.cardName ?? ""),
            last4:
              data.method === "paypal"
                ? ""
                : (data.cardNumber ?? "").replace(/\s+/g, "").slice(-4),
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
      <div className="relative mx-auto w-full max-w-[var(--site-max)] px-[var(--site-gutter)] pt-[var(--site-header-offset)] pb-[calc(9rem+env(safe-area-inset-bottom,0px))] lg:px-8 lg:pb-[clamp(4rem,8vw,8rem)] xl:px-10">
        <header className={dir === "rtl" ? "text-right" : "text-left"}>
          <h1 className="font-display text-3xl text-bg-charcoal text-balance sm:text-4xl md:text-5xl">
            {t.checkout.title}
          </h1>
          <p className="mt-2 max-w-prose text-sm text-pretty text-limoo/60">
            {t.checkout.subtitle}
          </p>
        </header>

        <div className="mt-8">
          <CheckoutProgress current={step} />
        </div>

        {/* Mobile: compact summary first */}
        <div className="mt-6 min-w-0 lg:hidden">
          <CheckoutOrderSummary {...summaryProps} compact />
        </div>

        <div
          className={`mt-8 grid min-w-0 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 ${
            dir === "rtl" ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div className="min-h-0 min-w-0 space-y-8 lg:min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0 max-w-full"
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

            {/* Upsell after the form — mobile emphasis, still useful on desktop */}
            <div className="min-w-0 max-w-full">
              <CheckoutMissedItems />
            </div>
          </div>

          {/* Desktop sticky summary */}
          <div className="hidden min-w-0 lg:block">
            <CheckoutOrderSummary
              {...summaryProps}
              className="lg:sticky lg:top-28"
            />
          </div>
        </div>
      </div>

      <CheckoutStickyBar
        total={stickyTotal}
        showBack={step > 0}
        onBack={() => setStep(step === 2 ? 1 : 0)}
        submitLabel={
          step === 2 ? t.checkout.placeOrder : t.checkout.continue
        }
      />
    </div>
  );
}
