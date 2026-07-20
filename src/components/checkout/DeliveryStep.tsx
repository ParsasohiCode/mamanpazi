"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  deliverySchema,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_RATES,
  shippingCostFor,
  type DeliveryForm,
} from "@/lib/checkoutSchema";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCartStore } from "@/stores/cartStore";
import { cn } from "@/lib/utils";
import { CHECKOUT_FORM_ID } from "./CheckoutStickyBar";

type Props = {
  defaultValues?: Partial<DeliveryForm>;
  onSubmit: (data: DeliveryForm) => void;
  onBack: () => void;
};

export function DeliveryStep({ defaultValues, onSubmit, onBack }: Props) {
  const { t, locale, dir } = useLanguage();
  const items = useCartStore((s) => s.items);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const { register, handleSubmit, watch } = useForm<DeliveryForm>({
    resolver: zodResolver(deliverySchema),
    defaultValues: { method: "standard", ...defaultValues },
  });

  const method = watch("method");

  const options = [
    {
      id: "standard" as const,
      title: t.checkout.delivery.standardTitle,
      body: t.checkout.delivery.standardBody,
      price: SHIPPING_RATES.standard,
    },
    {
      id: "express" as const,
      title: t.checkout.delivery.expressTitle,
      body: t.checkout.delivery.expressBody,
      price: SHIPPING_RATES.express,
    },
  ];

  return (
    <form
      id={CHECKOUT_FORM_ID}
      onSubmit={handleSubmit(onSubmit)}
      className="box-border w-full max-w-full min-w-0 space-y-4"
    >
      <h2
        className={`font-display text-2xl text-bg-charcoal ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.deliveryTitle}
      </h2>
      <p
        className={`text-sm text-limoo/65 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.deliverySubtitle}
      </p>

      {freeShipping ? (
        <p
          className={`rounded-xl bg-pistachio/15 px-3 py-2 text-sm text-pistachio ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          {t.cart.freeDeliveryUnlocked}
        </p>
      ) : null}

      <div className="space-y-3">
        {options.map((opt) => {
          const selected = method === opt.id;
          const displayPrice = shippingCostFor(opt.id, subtotal);
          return (
            <label
              key={opt.id}
              className={cn(
                "relative flex cursor-pointer gap-4 rounded-2xl border p-4 transition-colors",
                selected
                  ? "border-saffron bg-saffron/10"
                  : "border-border/60 hover:border-limoo/30",
                dir === "rtl" && "flex-row-reverse text-right",
              )}
            >
              <input
                type="radio"
                value={opt.id}
                className="sr-only"
                {...register("method")}
              />
              <span
                className={cn(
                  "mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  selected ? "border-saffron" : "border-limoo/30",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="delivery-dot"
                    className="h-2 w-2 rounded-full bg-saffron"
                  />
                ) : null}
              </span>
              <span className="flex-1">
                <span className="block font-medium text-bg-charcoal">
                  {opt.title}
                </span>
                <span className="mt-0.5 block text-sm text-limoo/65">
                  {opt.body}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 text-sm font-medium tabular-nums",
                  displayPrice === 0 ? "text-pistachio" : "text-bg-charcoal",
                )}
              >
                {displayPrice === 0
                  ? t.checkout.shippingFree
                  : formatPrice(opt.price, locale)}
              </span>
            </label>
          );
        })}
      </div>

      <div
        className={`mt-4 hidden gap-3 lg:flex ${dir === "rtl" ? "flex-row-reverse" : ""}`}
      >
        <button
          type="button"
          onClick={onBack}
          className="h-12 flex-1 rounded-full border border-border/70 text-sm text-limoo hover:bg-muted"
        >
          {t.checkout.back}
        </button>
        <button
          type="submit"
          className="h-12 flex-[1.4] rounded-full bg-sumac text-sm font-medium text-bg-cream hover:bg-sumac/90"
        >
          {t.checkout.continue}
        </button>
      </div>
    </form>
  );
}
