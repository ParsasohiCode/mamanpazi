"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  paymentSchema,
  type PaymentForm,
} from "@/lib/checkoutSchema";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CheckoutField } from "./CheckoutField";
import { CHECKOUT_FORM_ID } from "./CheckoutStickyBar";

type Props = {
  defaultValues?: Partial<PaymentForm>;
  onSubmit: (data: PaymentForm) => void;
  onBack: () => void;
};

export function PaymentStep({ defaultValues, onSubmit, onBack }: Props) {
  const { t, dir } = useLanguage();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    mode: "onChange",
    defaultValues: {
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      ...defaultValues,
    },
  });

  const values = watch();

  function errMsg(key?: string) {
    if (!key) return undefined;
    return t.checkout.errors[key as keyof typeof t.checkout.errors] ?? key;
  }

  function isValid(name: keyof PaymentForm) {
    return Boolean(
      (touchedFields[name] || dirtyFields[name]) &&
        values[name] &&
        !errors[name],
    );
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

      <CheckoutField
        id="cardName"
        label={t.checkout.fields.cardName}
        autoComplete="cc-name"
        registration={register("cardName")}
        error={
          errors.cardName
            ? { ...errors.cardName, message: errMsg(errors.cardName.message) }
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
        placeholder="4242 4242 4242 4242"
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
              ? { ...errors.expiry, message: errMsg(errors.expiry.message) }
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
          {t.checkout.placeOrder}
        </button>
      </div>
    </form>
  );
}
