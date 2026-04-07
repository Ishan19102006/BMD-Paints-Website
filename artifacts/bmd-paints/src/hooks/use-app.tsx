import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppStore {
  navUnlocked: boolean;
  unlockNav: () => void;
}

export const useApp = create<AppStore>()(
  persist(
    (set) => ({
      navUnlocked: false,
      unlockNav: () => set({ navUnlocked: true }),
    }),
    { name: "bmd-app-state" }
  )
);
