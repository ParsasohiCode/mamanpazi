"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  isCardPayment,
  paymentSchema,
  type PaymentForm,
  type PaymentMethod,
} from "@/lib/checkoutSchema";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";
import { CheckoutField } from "./CheckoutField";
import { CHECKOUT_FORM_ID } from "./CheckoutStickyBar";

type Props = {
  defaultValues?: Partial<PaymentForm>;
  onSubmit: (data: PaymentForm) => void;
  onBack: () => void;
};

const METHODS: PaymentMethod[] = ["visa", "mastercard", "paypal"];

function VisaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden>
      <rect width="48" height="32" rx="4" fill="#1A1F71" />
      <text
        x="24"
        y="21"
        textAnchor="middle"
        fill="#fff"
        fontSize="11"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.5"
      >
        VISA
      </text>
    </svg>
  );
}

function MastercardMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden>
      <rect width="48" height="32" rx="4" fill="#252525" />
      <circle cx="19" cy="16" r="8" fill="#EB001B" />
      <circle cx="29" cy="16" r="8" fill="#F79E1B" />
      <path
        d="M24 9.5a8 8 0 0 1 0 13 8 8 0 0 1 0-13Z"
        fill="#FF5F00"
      />
    </svg>
  );
}

function PaypalMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden>
      <rect width="48" height="32" rx="4" fill="#003087" />
      <text
        x="24"
        y="15"
        textAnchor="middle"
        fill="#fff"
        fontSize="8"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        Pay
      </text>
      <text
        x="24"
        y="24"
        textAnchor="middle"
        fill="#009CDE"
        fontSize="8"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        Pal
      </text>
    </svg>
  );
}

function MethodMark({ method }: { method: PaymentMethod }) {
  const cls = "h-7 w-11 shrink-0 rounded-sm shadow-sm";
  if (method === "visa") return <VisaMark className={cls} />;
  if (method === "mastercard") return <MastercardMark className={cls} />;
  return <PaypalMark className={cls} />;
}

export function PaymentStep({ defaultValues, onSubmit, onBack }: Props) {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    mode: "onChange",
    defaultValues: {
      method: "visa",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      ...defaultValues,
    },
  });

  const values = watch();
  const method = values.method ?? "visa";
  const showCard = isCardPayment(method);

  function errMsg(key?: string) {
    if (!key) return undefined;
    return t.checkout.errors[key as keyof typeof t.checkout.errors] ?? key;
  }

  function isValid(name: "cardName" | "cardNumber" | "expiry" | "cvc") {
    return Boolean(
      (touchedFields[name] || dirtyFields[name]) &&
        values[name] &&
        !errors[name],
    );
  }

  function selectMethod(next: PaymentMethod) {
    setValue("method", next, { shouldValidate: true, shouldDirty: true });
  }

  return (
    <form
      id={CHECKOUT_FORM_ID}
      onSubmit={handleSubmit(onSubmit)}
      className="box-border w-full max-w-full min-w-0 space-y-4"
      noValidate
    >
      <h2
        className={`font-display text-2xl text-bg-charcoal ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.paymentTitle}
      </h2>
      <p
        className={`text-sm text-limoo/65 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.paymentSubtitle}
      </p>

      <div className="rounded-xl border border-saffron/30 bg-saffron/10 px-4 py-3 text-xs text-limoo/80">
        {t.checkout.mockNotice}
      </div>

      <fieldset className="min-w-0">
        <legend
          className={cn(
            "mb-2 text-xs font-medium tracking-wide text-limoo/65",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          {t.checkout.paymentMethod}
        </legend>
        <div
          className="grid grid-cols-3 gap-2.5"
          role="radiogroup"
          aria-label={t.checkout.paymentMethod}
        >
          {METHODS.map((id) => {
            const selected = method === id;
            const label =
              id === "visa"
                ? t.checkout.methods.visa
                : id === "mastercard"
                  ? t.checkout.methods.mastercard
                  : t.checkout.methods.paypal;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => selectMethod(id)}
                className={cn(
                  "pressable flex flex-col items-center gap-2 rounded-2xl border px-2 py-3 transition-colors",
                  selected
                    ? "border-saffron bg-saffron/12 shadow-sm"
                    : "border-border/60 bg-bg-cream/80 hover:border-limoo/30 hover:bg-peach/20",
                )}
              >
                <MethodMark method={id} />
                <span className="text-[0.7rem] font-medium text-bg-charcoal">
                  {label}
                </span>
                <span
                  className={cn(
                    "flex h-3.5 w-3.5 items-center justify-center rounded-full border",
                    selected ? "border-saffron" : "border-limoo/30",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId={reduced ? undefined : "pay-method-dot"}
                      className="h-1.5 w-1.5 rounded-full bg-saffron"
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
        <input type="hidden" {...register("method")} />
      </fieldset>

      {showCard ? (
        <div className="space-y-4">
          <CheckoutField
            id="cardName"
            label={t.checkout.fields.cardName}
            autoComplete="cc-name"
            registration={register("cardName")}
            error={
              errors.cardName
                ? {
                    ...errors.cardName,
                    message: errMsg(errors.cardName.message),
                  }
                : undefined
            }
            valid={isValid("cardName")}
          />
          <CheckoutField
            id="cardNumber"
            label={t.checkout.fields.cardNumber}
            autoComplete="cc-number"
            inputMode="numeric"
            dir="ltr"
            placeholder={
              method === "mastercard"
                ? "5555 5555 5555 4444"
                : "4242 4242 4242 4242"
            }
            registration={register("cardNumber")}
            error={
              errors.cardNumber
                ? {
                    ...errors.cardNumber,
                    message: errMsg(errors.cardNumber.message),
                  }
                : undefined
            }
            valid={isValid("cardNumber")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <CheckoutField
              id="expiry"
              label={t.checkout.fields.expiry}
              autoComplete="cc-exp"
              dir="ltr"
              placeholder="MM/YY"
              registration={register("expiry")}
              error={
                errors.expiry
                  ? {
                      ...errors.expiry,
                      message: errMsg(errors.expiry.message),
                    }
                  : undefined
              }
              valid={isValid("expiry")}
            />
            <CheckoutField
              id="cvc"
              label={t.checkout.fields.cvc}
              autoComplete="cc-csc"
              inputMode="numeric"
              dir="ltr"
              placeholder="123"
              registration={register("cvc")}
              error={
                errors.cvc
                  ? { ...errors.cvc, message: errMsg(errors.cvc.message) }
                  : undefined
              }
              valid={isValid("cvc")}
            />
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "rounded-2xl border border-[#003087]/25 bg-[#003087]/[0.06] px-4 py-5",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-3",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <PaypalMark className="h-8 w-12 shrink-0 rounded-md shadow-sm" />
            <div>
              <p className="text-sm font-medium text-bg-charcoal">
                {t.checkout.paypalTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-limoo/65">
                {t.checkout.paypalBody}
              </p>
            </div>
          </div>
        </div>
      )}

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
          {method === "paypal"
            ? t.checkout.payWithPaypal
            : t.checkout.placeOrder}
        </button>
      </div>
    </form>
  );
}
