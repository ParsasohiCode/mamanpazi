"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  shippingSchema,
  type ShippingForm,
} from "@/lib/checkoutSchema";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAccountStore } from "@/stores/accountStore";
import { Textarea } from "@/components/ui/textarea";
import { CheckoutField } from "./CheckoutField";
import { CHECKOUT_FORM_ID } from "./CheckoutStickyBar";
import { SavedAddressPicker } from "./SavedAddressPicker";
import { cn } from "@/lib/utils";

type Props = {
  defaultValues?: Partial<ShippingForm>;
  onSubmit: (data: ShippingForm) => void;
};

export function ShippingStep({ defaultValues, onSubmit }: Props) {
  const { t, dir } = useLanguage();
  const loggedIn = useAccountStore((s) => s.loggedIn);
  const profile = useAccountStore((s) => s.profile);
  const addresses = useAccountStore((s) => s.addresses);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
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
      orderNote: "",
      ...defaultValues,
    },
  });

  const values = watch();

  // Prefill contact from profile when signed in and fields are still empty
  useEffect(() => {
    if (!loggedIn || defaultValues) return;
    if (!values.fullName && profile.displayName) {
      setValue("fullName", profile.displayName, { shouldValidate: true });
    }
    if (!values.email && profile.email) {
      setValue("email", profile.email, { shouldValidate: true });
    }
    if (!values.phone && profile.phone) {
      setValue("phone", profile.phone, { shouldValidate: true });
    }
    // Apply default saved address once if form address is empty
    const def = addresses.find((a) => a.isDefault) ?? addresses[0];
    if (def && !values.address) {
      setValue("address", def.line1, { shouldValidate: true });
      setValue("city", def.city, { shouldValidate: true });
      setValue("province", def.province, { shouldValidate: true });
      setValue("postalCode", def.postal, { shouldValidate: true });
      setSelectedAddressId(def.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot profile hydrate
  }, [loggedIn]);

  function errMsg(key?: string) {
    if (!key) return undefined;
    return t.checkout.errors[key as keyof typeof t.checkout.errors] ?? key;
  }

  function isValid(name: keyof ShippingForm) {
    if (name === "orderNote") return false;
    return Boolean(
      (touchedFields[name] || dirtyFields[name]) &&
        values[name] &&
        !errors[name],
    );
  }

  function applyAddress(address: (typeof addresses)[number]) {
    reset({
      ...values,
      address: address.line1,
      city: address.city,
      province: address.province,
      postalCode: address.postal,
    });
    setSelectedAddressId(address.id);
  }

  return (
    <form
      id={CHECKOUT_FORM_ID}
      onSubmit={handleSubmit(onSubmit)}
      className="box-border w-full max-w-full min-w-0 space-y-4"
      noValidate
    >
      <h2
        className={`font-display text-2xl text-bg-charcoal text-balance ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.shippingTitle}
      </h2>
      <p
        className={`max-w-prose text-sm text-pretty text-limoo/65 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        {t.checkout.shippingSubtitle}
      </p>

      {loggedIn ? (
        <SavedAddressPicker
          addresses={addresses}
          selectedId={selectedAddressId}
          onSelect={applyAddress}
        />
      ) : null}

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
          inputMode="tel"
          dir="ltr"
          maxLength={20}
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

      <div className={dir === "rtl" ? "text-right" : "text-left"}>
        <label
          htmlFor="orderNote"
          className="mb-1.5 block text-xs font-medium tracking-wide text-limoo/65"
        >
          {t.checkout.fields.orderNote}
          <span className="ms-1 font-normal text-limoo/40">
            ({t.checkout.fields.optional})
          </span>
        </label>
        <Textarea
          id="orderNote"
          rows={3}
          maxLength={280}
          placeholder={t.checkout.fields.orderNotePlaceholder}
          className={cn(
            "box-border min-h-[88px] w-full max-w-full rounded-xl border-border/70 bg-bg-cream text-base focus:border-saffron focus:ring-2 focus:ring-saffron/25",
            errors.orderNote && "border-sumac focus:ring-sumac/30",
          )}
          {...register("orderNote")}
        />
        <div
          className={cn(
            "mt-1 flex items-center justify-between gap-2 text-xs",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          {errors.orderNote ? (
            <p className="text-sumac" role="alert">
              {errMsg(errors.orderNote.message)}
            </p>
          ) : (
            <p className="text-limoo/45">{t.checkout.fields.orderNoteHint}</p>
          )}
          <span className="shrink-0 tabular-nums text-limoo/40">
            {(values.orderNote ?? "").length}/280
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 hidden h-12 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90 lg:block"
      >
        {t.checkout.continue}
      </button>
    </form>
  );
}
