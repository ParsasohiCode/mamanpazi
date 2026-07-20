import { z } from "zod";

/** Canadian postal: A1A 1A1 or A1A1A1 */
const CA_POSTAL = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/i;

const CA_PROVINCES = new Set([
  "AB",
  "BC",
  "MB",
  "NB",
  "NL",
  "NS",
  "NT",
  "NU",
  "ON",
  "PE",
  "QC",
  "SK",
  "YT",
  "ALBERTA",
  "BRITISH COLUMBIA",
  "MANITOBA",
  "NEW BRUNSWICK",
  "NEWFOUNDLAND AND LABRADOR",
  "NEWFOUNDLAND",
  "LABRADOR",
  "NOVA SCOTIA",
  "NORTHWEST TERRITORIES",
  "NUNAVUT",
  "ONTARIO",
  "PRINCE EDWARD ISLAND",
  "QUEBEC",
  "QUÉBEC",
  "SASKATCHEWAN",
  "YUKON",
]);

function normalizeProvince(v: string) {
  return v.trim().toUpperCase().replace(/\s+/g, " ");
}

export const shippingSchema = z.object({
  fullName: z.string().trim().min(2, "name"),
  email: z.string().trim().email("email"),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s+\-()]+$/, "phone")
    .refine((v) => {
      const digits = v.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "phone"),
  address: z
    .string()
    .trim()
    .min(5, "address")
    .max(100, "address")
    .regex(/^[\p{L}\p{N}][\p{L}\p{N}\s.,'#/\-]{4,99}$/u, "address")
    .refine((v) => /\d/.test(v) && /\p{L}/u.test(v), "address"),
  city: z
    .string()
    .trim()
    .min(2, "city")
    .max(50, "city")
    .regex(/^[\p{L}][\p{L}\s.'\-]{1,49}$/u, "city"),
  province: z
    .string()
    .trim()
    .min(2, "province")
    .max(40, "province")
    .refine((v) => CA_PROVINCES.has(normalizeProvince(v)), "province"),
  postalCode: z.string().trim().regex(CA_POSTAL, "postal"),
  /** Optional note / caption for the kitchen */
  orderNote: z.string().trim().max(280, "orderNote"),
});

/** Canadian saved-address fields (account center). */
export const savedAddressSchema = z.object({
  label: z
    .string()
    .trim()
    .min(2, "label")
    .max(40, "label")
    .regex(/^[\p{L}\p{N}][\p{L}\p{N}\s.'&\-]{0,39}$/u, "label"),
  line1: z
    .string()
    .trim()
    .min(5, "line1")
    .max(100, "line1")
    .regex(/^[\p{L}\p{N}][\p{L}\p{N}\s.,'#/\-]{4,99}$/u, "line1")
    .refine((v) => /\d/.test(v) && /\p{L}/u.test(v), "line1"),
  city: z
    .string()
    .trim()
    .min(2, "city")
    .max(50, "city")
    .regex(/^[\p{L}][\p{L}\s.'\-]{1,49}$/u, "city"),
  province: z
    .string()
    .trim()
    .min(2, "province")
    .max(40, "province")
    .refine((v) => CA_PROVINCES.has(normalizeProvince(v)), "province"),
  postal: z.string().trim().regex(CA_POSTAL, "postal"),
});

export type SavedAddressForm = z.infer<typeof savedAddressSchema>;

export const deliverySchema = z.object({
  method: z.enum(["standard", "express"]),
});

export const paymentSchema = z
  .object({
    method: z.enum(["visa", "mastercard", "paypal"]),
    cardName: z.string(),
    cardNumber: z.string(),
    expiry: z.string(),
    cvc: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.method === "paypal") return;

    if (data.cardName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        message: "cardName",
        path: ["cardName"],
      });
    }
    if (!/^\d{16}$/.test(data.cardNumber.replace(/\s+/g, ""))) {
      ctx.addIssue({
        code: "custom",
        message: "cardNumber",
        path: ["cardNumber"],
      });
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.expiry.trim())) {
      ctx.addIssue({
        code: "custom",
        message: "expiry",
        path: ["expiry"],
      });
    }
    if (!/^\d{3,4}$/.test(data.cvc.trim())) {
      ctx.addIssue({
        code: "custom",
        message: "cvc",
        path: ["cvc"],
      });
    }
  });

export type ShippingForm = z.infer<typeof shippingSchema>;
export type DeliveryForm = z.infer<typeof deliverySchema>;
export type PaymentForm = z.infer<typeof paymentSchema>;
export type PaymentMethod = PaymentForm["method"];

export type CheckoutData = ShippingForm &
  DeliveryForm &
  PaymentForm & {
    orderId: string;
  };

export const SHIPPING_RATES = {
  standard: 8,
  express: 18,
} as const;

/** CAD — free delivery when cart subtotal is at or above this. */
export const FREE_SHIPPING_THRESHOLD = 100;

export function shippingCostFor(
  method: keyof typeof SHIPPING_RATES,
  subtotal: number,
) {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_RATES[method];
}

export function isCardPayment(method: PaymentMethod) {
  return method === "visa" || method === "mastercard";
}
