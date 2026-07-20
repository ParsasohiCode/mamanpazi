import { create } from "zustand";
import { persist } from "zustand/middleware";
import productsJson from "@/data/products.json";
import ordersJson from "@/data/orders.json";
import customersJson from "@/data/customers.json";
import messagesJson from "@/data/messages.json";
import usersJson from "@/data/users.json";
import commentsJson from "@/data/comments.json";
import {
  mergeCategoryLists,
  migrateCategoryId,
  normalizePersistedCategories,
  toAdminCategory,
} from "@/lib/adminCategories";
import { resolveProductImage } from "@/lib/foodImages";
import type {
  AdminCategory,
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
  categories: AdminCategory[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
  messages: AdminMessage[];
  users: AdminUser[];
  comments: AdminComment[];
  upsertProduct: (product: AdminProduct) => void;
  deleteProduct: (id: string) => void;
  addCategory: (input: { name: string; image: string }) => AdminCategory | null;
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

const seededProducts = withResolvedImages(productsJson as AdminProduct[]);

const seed = {
  products: seededProducts,
  categories: normalizePersistedCategories(undefined, seededProducts),
  orders: ordersJson as AdminOrder[],
  customers: customersJson as AdminCustomer[],
  messages: messagesJson as AdminMessage[],
  users: usersJson as AdminUser[],
  comments: commentsJson as AdminComment[],
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      ...seed,
      upsertProduct: (product) =>
        set((s) => {
          const normalized = {
            ...product,
            category: product.category.trim() || "dishes",
          };
          const idx = s.products.findIndex((p) => p.id === normalized.id);
          const products =
            idx === -1
              ? [normalized, ...s.products]
              : s.products.map((p, i) => (i === idx ? normalized : p));
          const ensureCat = toAdminCategory(normalized.category);
          return {
            products,
            categories: mergeCategoryLists(s.categories, [ensureCat]),
          };
        }),
      deleteProduct: (id) =>
        set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      addCategory: ({ name, image }) => {
        const cat = toAdminCategory({
          id: "",
          name,
          image,
        });
        // Prefer slug from name; regenerate id properly
        const created = toAdminCategory({
          id: cat.id,
          name: name.trim(),
          image: image || cat.image,
        });
        const existing = get().categories;
        if (
          existing.some(
            (c) =>
              c.id === created.id ||
              c.name.toLowerCase() === created.name.toLowerCase(),
          )
        ) {
          return null;
        }
        set({
          categories: mergeCategoryLists(existing, [created]),
        });
        return created;
      },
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
    {
      name: "mamanpazi-admin",
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AdminState>;
        const migrated = (p.products ?? current.products).map((product) => ({
          ...product,
          category: migrateCategoryId(product.category),
        }));
        // Keep local edits, but surface any new seed products not yet persisted
        const byId = new Map(migrated.map((product) => [product.id, product]));
        for (const seedProduct of current.products) {
          if (!byId.has(seedProduct.id)) {
            byId.set(seedProduct.id, {
              ...seedProduct,
              category: migrateCategoryId(seedProduct.category),
            });
          }
        }
        const products = [...byId.values()];
        return {
          ...current,
          ...p,
          products,
          categories: normalizePersistedCategories(p.categories, products),
        };
      },
    },
  ),
);
