import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  slug: string;
  name: { en: string; fa: string };
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  accent?: string;
  category?: string;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  lastRemoved: CartItem | null;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (id: string) => void;
  undoRemove: () => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      lastRemoved: null,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (item, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: i.quantity + qty }
                  : i,
              ),
            };
          }
          return {
            items: [...state.items, { ...item, quantity: qty }],
          };
        }),
      removeItem: (id) =>
        set((state) => {
          const removed = state.items.find((i) => i.id === id) ?? null;
          return {
            items: state.items.filter((i) => i.id !== id),
            lastRemoved: removed,
          };
        }),
      undoRemove: () =>
        set((state) => {
          if (!state.lastRemoved) return state;
          return {
            items: [...state.items, state.lastRemoved],
            lastRemoved: null,
          };
        }),
      setQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            const removed = state.items.find((i) => i.id === id) ?? null;
            return {
              items: state.items.filter((i) => i.id !== id),
              lastRemoved: removed,
            };
          }
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity } : i,
            ),
          };
        }),
      clearCart: () => set({ items: [], lastRemoved: null }),
    }),
    {
      name: "mamanpazi-cart",
      partialize: (s) => ({ items: s.items }),
    },
  ),
);
