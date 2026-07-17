import { create } from "zustand";
import { persist } from "zustand/middleware";
import productsJson from "@/data/products.json";
import ordersJson from "@/data/orders.json";
import customersJson from "@/data/customers.json";
import messagesJson from "@/data/messages.json";
import usersJson from "@/data/users.json";
import commentsJson from "@/data/comments.json";
import { resolveProductImage } from "@/lib/foodImages";
import type {
  AdminComment,
  AdminCustomer,
  AdminMessage,
  AdminOrder,
  AdminProduct,
  AdminUser,
  OrderStatus,
} from "@/types/admin";

type AdminState = {
  products: AdminProduct[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
  messages: AdminMessage[];
  users: AdminUser[];
  comments: AdminComment[];
  hydratedFromSeed: boolean;
  upsertProduct: (product: AdminProduct) => void;
  deleteProduct: (id: string) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  markMessageRead: (id: string, read?: boolean) => void;
  deleteMessage: (id: string) => void;
  setUserActive: (id: string, active: boolean) => void;
  setUserRole: (id: string, role: AdminUser["role"]) => void;
  setCommentApproved: (id: string, approved: boolean) => void;
  deleteComment: (id: string) => void;
  resetToSeed: () => void;
};

function withResolvedImages(list: AdminProduct[]) {
  return list.map((p) => ({
    ...p,
    image: resolveProductImage(p.category, p.slug, p.image),
  }));
}

const seed = {
  products: withResolvedImages(productsJson as AdminProduct[]),
  orders: ordersJson as AdminOrder[],
  customers: customersJson as AdminCustomer[],
  messages: messagesJson as AdminMessage[],
  users: usersJson as AdminUser[],
  comments: commentsJson as AdminComment[],
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      ...seed,
      hydratedFromSeed: true,
      upsertProduct: (product) =>
        set((s) => {
          const idx = s.products.findIndex((p) => p.id === product.id);
          if (idx === -1) return { products: [product, ...s.products] };
          const products = [...s.products];
          products[idx] = product;
          return { products };
        }),
      deleteProduct: (id) =>
        set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      setOrderStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      markMessageRead: (id, read = true) =>
        set((s) => ({
          messages: s.messages.map((m) => (m.id === id ? { ...m, read } : m)),
        })),
      deleteMessage: (id) =>
        set((s) => ({ messages: s.messages.filter((m) => m.id !== id) })),
      setUserActive: (id, active) =>
        set((s) => ({
          users: s.users.map((u) => (u.id === id ? { ...u, active } : u)),
        })),
      setUserRole: (id, role) =>
        set((s) => ({
          users: s.users.map((u) => (u.id === id ? { ...u, role } : u)),
        })),
      setCommentApproved: (id, approved) =>
        set((s) => ({
          comments: s.comments.map((c) =>
            c.id === id ? { ...c, approved } : c,
          ),
        })),
      deleteComment: (id) =>
        set((s) => ({ comments: s.comments.filter((c) => c.id !== id) })),
      resetToSeed: () => set({ ...seed }),
    }),
    { name: "mamanpazi-admin" },
  ),
);
