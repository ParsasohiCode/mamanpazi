import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/stores/cartStore";
import type {
  DeliveryForm,
  PaymentForm,
  PaymentMethod,
  ShippingForm,
} from "@/lib/checkoutSchema";

export type PlacedOrder = {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingInfo: ShippingForm;
  delivery: DeliveryForm;
  payment: {
    method: PaymentMethod;
    cardName?: string;
    last4?: string;
  };
};

type CheckoutState = {
  step: number;
  shipping: ShippingForm | null;
  delivery: DeliveryForm | null;
  payment: PaymentForm | null;
  lastOrder: PlacedOrder | null;
  orders: PlacedOrder[];
  setStep: (step: number) => void;
  setShipping: (data: ShippingForm) => void;
  setDelivery: (data: DeliveryForm) => void;
  setPayment: (data: PaymentForm) => void;
  placeOrder: (order: PlacedOrder) => void;
  resetCheckout: () => void;
};

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      step: 0,
      shipping: null,
      delivery: null,
      payment: null,
      lastOrder: null,
      orders: [],
      setStep: (step) => set({ step }),
      setShipping: (shipping) => set({ shipping }),
      setDelivery: (delivery) => set({ delivery }),
      setPayment: (payment) => set({ payment }),
      placeOrder: (order) =>
        set((state) => ({
          lastOrder: order,
          orders: [order, ...state.orders].slice(0, 20),
          step: 3,
          shipping: null,
          delivery: null,
          payment: null,
        })),
      resetCheckout: () =>
        set({ step: 0, shipping: null, delivery: null, payment: null }),
    }),
    {
      name: "mamanpazi-checkout",
      partialize: (s) => ({
        lastOrder: s.lastOrder,
        orders: s.orders,
      }),
    },
  ),
);
