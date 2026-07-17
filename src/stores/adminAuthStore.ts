import { create } from "zustand";
import { persist } from "zustand/middleware";
import usersJson from "@/data/users.json";
import type { AdminUser } from "@/types/admin";

/** Preview credentials — not real security. */
export const MOCK_PASSWORDS: Record<string, string> = {
  "admin@mamanpazi.ca": "mamanpazi",
  "editor@mamanpazi.ca": "editor123",
  "ops@mamanpazi.ca": "viewer123",
};

type AdminAuthState = {
  user: AdminUser | null;
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  logout: () => void;
};

const users = usersJson as AdminUser[];

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, password) => {
        const normalized = email.trim().toLowerCase();
        const found = users.find((u) => u.email.toLowerCase() === normalized);
        if (!found) {
          return { ok: false, error: "credentials" };
        }
        if (!found.active) {
          return { ok: false, error: "inactive" };
        }
        const expected = MOCK_PASSWORDS[found.email];
        if (!expected || password !== expected) {
          return { ok: false, error: "credentials" };
        }
        set({ user: found });
        return { ok: true };
      },
      logout: () => set({ user: null }),
    }),
    { name: "mamanpazi-admin-auth" },
  ),
);
