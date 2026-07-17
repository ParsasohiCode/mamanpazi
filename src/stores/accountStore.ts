import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AccountProfile = {
  displayName: string;
  email: string;
  phone: string;
  city: string;
  newsletter: boolean;
};

type AccountState = {
  profile: AccountProfile;
  updateProfile: (patch: Partial<AccountProfile>) => void;
};

const defaultProfile: AccountProfile = {
  displayName: "",
  email: "",
  phone: "",
  city: "",
  newsletter: true,
};

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),
    }),
    { name: "mamanpazi-account" },
  ),
);
