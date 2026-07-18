import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useCartStore } from "@/stores/cartStore";

export type AccountProfile = {
  displayName: string;
  email: string;
  phone: string;
  city: string;
  newsletter: boolean;
  avatarUrl: string;
};

export type SavedAddress = {
  id: string;
  label: string;
  line1: string;
  city: string;
  province: string;
  postal: string;
  isDefault?: boolean;
};

type AccountState = {
  loggedIn: boolean;
  profile: AccountProfile;
  addresses: SavedAddress[];
  favorites: string[];
  recentlyViewed: string[];
  updateProfile: (patch: Partial<AccountProfile>) => void;
  signIn: (
    email: string,
    password: string,
  ) => { ok: true } | { ok: false; error: "credentials" | "empty" };
  signUp: (
    name: string,
    email: string,
    password: string,
  ) => { ok: true } | { ok: false; error: "empty" | "exists" };
  logout: () => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, patch: Partial<SavedAddress>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  trackView: (productId: string) => void;
};

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&auto=format&fit=crop&q=60";

const defaultProfile: AccountProfile = {
  displayName: "",
  email: "",
  phone: "",
  city: "",
  newsletter: true,
  avatarUrl: DEFAULT_AVATAR,
};

const demoAddresses: SavedAddress[] = [
  {
    id: "addr-home",
    label: "Home",
    line1: "214 Maple Grove Ave",
    city: "Toronto",
    province: "ON",
    postal: "M4K 1A1",
    isDefault: true,
  },
];

export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      loggedIn: false,
      profile: defaultProfile,
      addresses: [],
      favorites: [],
      recentlyViewed: [],

      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),

      signIn: (email, password) => {
        const e = email.trim().toLowerCase();
        const p = password.trim();
        if (!e || !p) return { ok: false, error: "empty" };

        const existing = get().profile.email.toLowerCase();
        // Accept demo kitchen guest, or matching saved profile email, or any email with 4+ char password (mock)
        const isDemo =
          e === "guest@mamanpazi.ca" || e === "hello@mamanpazi.ca";
        const matchesSaved = existing && existing === e;
        if (!isDemo && !matchesSaved && p.length < 4) {
          return { ok: false, error: "credentials" };
        }

        const nameFromEmail = e.split("@")[0]?.replace(/[._]/g, " ") ?? "Guest";
        set((s) => ({
          loggedIn: true,
          profile: {
            ...s.profile,
            email: e,
            displayName:
              s.profile.displayName ||
              (isDemo ? "Kitchen Guest" : titleCase(nameFromEmail)),
            avatarUrl: s.profile.avatarUrl || DEFAULT_AVATAR,
            city: s.profile.city || (isDemo ? "Toronto" : s.profile.city),
          },
          addresses:
            s.addresses.length > 0
              ? s.addresses
              : isDemo
                ? demoAddresses
                : s.addresses,
        }));
        return { ok: true };
      },

      signUp: (name, email, password) => {
        const n = name.trim();
        const e = email.trim().toLowerCase();
        const p = password.trim();
        if (!n || !e || !p) return { ok: false, error: "empty" };
        if (get().loggedIn && get().profile.email === e) {
          return { ok: false, error: "exists" };
        }
        set({
          loggedIn: true,
          profile: {
            ...defaultProfile,
            displayName: n,
            email: e,
            avatarUrl: DEFAULT_AVATAR,
            newsletter: true,
          },
          addresses: [],
        });
        return { ok: true };
      },

      logout: () => {
        // Guest cart is device-local until a real backend owns per-user carts.
        useCartStore.getState().clearCart();
        set((s) => ({
          loggedIn: false,
          profile: s.profile,
        }));
      },

      addAddress: (address) =>
        set((s) => {
          const id = `addr-${Date.now()}`;
          const next = [
            ...s.addresses.map((a) =>
              address.isDefault ? { ...a, isDefault: false } : a,
            ),
            { ...address, id },
          ];
          if (next.length === 1) next[0]!.isDefault = true;
          return { addresses: next };
        }),

      updateAddress: (id, patch) =>
        set((s) => ({
          addresses: s.addresses.map((a) => {
            if (a.id !== id) {
              return patch.isDefault ? { ...a, isDefault: false } : a;
            }
            return { ...a, ...patch };
          }),
        })),

      removeAddress: (id) =>
        set((s) => {
          const next = s.addresses.filter((a) => a.id !== id);
          if (next.length && !next.some((a) => a.isDefault)) {
            next[0]!.isDefault = true;
          }
          return { addresses: next };
        }),

      setDefaultAddress: (id) =>
        set((s) => ({
          addresses: s.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        })),

      toggleFavorite: (productId) =>
        set((s) => {
          const has = s.favorites.includes(productId);
          return {
            favorites: has
              ? s.favorites.filter((id) => id !== productId)
              : [productId, ...s.favorites].slice(0, 40),
          };
        }),

      isFavorite: (productId) => get().favorites.includes(productId),

      trackView: (productId) =>
        set((s) => ({
          recentlyViewed: [
            productId,
            ...s.recentlyViewed.filter((id) => id !== productId),
          ].slice(0, 16),
        })),
    }),
    {
      name: "mamanpazi-account",
      version: 2,
      migrate: (persisted) => {
        const p = (persisted ?? {}) as Partial<AccountState>;
        return {
          loggedIn: Boolean(p.loggedIn),
          profile: {
            ...defaultProfile,
            ...(p.profile ?? {}),
            avatarUrl: p.profile?.avatarUrl || DEFAULT_AVATAR,
          },
          addresses: Array.isArray(p.addresses) ? p.addresses : [],
          favorites: Array.isArray(p.favorites) ? p.favorites : [],
          recentlyViewed: Array.isArray(p.recentlyViewed)
            ? p.recentlyViewed
            : [],
        };
      },
      partialize: (s) => ({
        loggedIn: s.loggedIn,
        profile: s.profile,
        addresses: s.addresses,
        favorites: s.favorites,
        recentlyViewed: s.recentlyViewed,
      }),
    },
  ),
);

function titleCase(s: string) {
  return s
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export { DEFAULT_AVATAR };
