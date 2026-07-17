"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  shippingSchema,
  type ShippingForm,
} from "@/lib/checkoutSchema";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CheckoutField } from "./CheckoutField";

type Props = {
  defaultValues?: Partial<ShippingForm>;
  onSubmit: (data: ShippingForm) => void;
};

export function ShippingStep({ defaultValues, onSubmit }: Props) {
  const { t, dir } = useLanguage();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<ShippingForm>({
    resolver: zodResolver(shippingSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      province: "",
      postalCode: "",
      ...defaultValues,
    },
  });

  const values = watch();

  function errMsg(key?: string) {
    if (!key) return undefined;
    return t.checkout.errors[key as keyof typeof t.checkout.errors] ?? key;
  }

  function isValid(name: keyof ShippingForm) {
    return Boolean(
      (touchedFields[name] || dirtyFields[name]) &&
        values[name] &&
        !errors[name],
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <h2
        className={`font-display text-2xl text-bg-charcoal ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.shippingTitle}
      </h2>
      <p
        className={`text-sm text-limoo/65 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.shippingSubtitle}
      </p>

      <CheckoutField
        id="fullName"
        label={t.checkout.fields.fullName}
        registration={register("fullName")}
        error={
          errors.fullName
            ? { ...errors.fullName, message: errMsg(errors.fullName.message) }
            : undefined
        }
        valid={isValid("fullName")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <CheckoutField
          id="email"
          label={t.checkout.fields.email}
          type="email"
          autoComplete="email"
          dir="ltr"
          registration={register("email")}
          error={
            errors.email
              ? { ...errors.email, message: errMsg(errors.email.message) }
              : undefined
          }
          valid={isValid("email")}
        />
        <CheckoutField
          id="phone"
          label={t.checkout.fields.phone}
          type="tel"
          autoComplete="tel"
          dir="ltr"
          registration={register("phone")}
          error={
            errors.phone
              ? { ...errors.phone, message: errMsg(errors.phone.message) }
              : undefined
          }
          valid={isValid("phone")}
        />
      </div>
      <CheckoutField
        id="address"
        label={t.checkout.fields.address}
        autoComplete="street-address"
        registration={register("address")}
        error={
          errors.address
            ? { ...errors.address, message: errMsg(errors.address.message) }
            : undefined
        }
        valid={isValid("address")}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <CheckoutField
          id="city"
          label={t.checkout.fields.city}
          autoComplete="address-level2"
          registration={register("city")}
          error={
            errors.city
              ? { ...errors.city, message: errMsg(errors.city.message) }
              : undefined
          }
          valid={isValid("city")}
        />
        <CheckoutField
          id="province"
          label={t.checkout.fields.province}
          autoComplete="address-level1"
          registration={register("province")}
          error={
            errors.province
              ? { ...errors.province, message: errMsg(errors.province.message) }
              : undefined
          }
          valid={isValid("province")}
        />
        <CheckoutField
          id="postalCode"
          label={t.checkout.fields.postalCode}
          autoComplete="postal-code"
          dir="ltr"
          placeholder="A1A 1A1"
          registration={register("postalCode")}
          error={
            errors.postalCode
              ? {
                  ...errors.postalCode,
                  message: errMsg(errors.postalCode.message),
                }
              : undefined
          }
          valid={isValid("postalCode")}
        />
      </div>

      <button
        type="submit"
        className="mt-4 h-12 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90"
      >
        {t.checkout.continue}
      </button>
    </form>
  );
}
