import { z } from "zod";

export const shippingSchema = z.object({
  fullName: z.string().trim().min(2, "name"),
  email: z.string().trim().email("email"),
  phone: z
    .string()
    .trim()
    .min(10, "phone")
    .regex(/^[\d\s+\-()]+$/, "phone"),
  address: z.string().trim().min(5, "address"),
  city: z.string().trim().min(2, "city"),
  province: z.string().trim().min(2, "province"),
  postalCode: z
    .string()
    .trim()
    .regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/i, "postal"),
  /** Optional note / caption for the kitchen */
  orderNote: z.string().trim().max(280, "orderNote"),
});

export const deliverySchema = z.object({
  method: z.enum(["standard", "express"]),
});

export const paymentSchema = z.object({
  cardName: z.string().trim().min(2, "cardName"),
  cardNumber: z
    .string()
    .trim()
    .refine((v) => /^\d{16}$/.test(v.replace(/\s+/g, "")), "cardNumber"),
  expiry: z
    .string()
    .trim()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "expiry"),
  cvc: z.string().trim().regex(/^\d{3,4}$/, "cvc"),
});

export type ShippingForm = z.infer<typeof shippingSchema>;
export type DeliveryForm = z.infer<typeof deliverySchema>;
export type PaymentForm = z.infer<typeof paymentSchema>;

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
