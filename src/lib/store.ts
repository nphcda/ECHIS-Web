// lib/store.ts
import { User } from "@/interfaces/responses/auth.interface";
import { create, StateCreator } from "zustand";
import { devtools, persist, PersistOptions } from "zustand/middleware";
import { addToStore, deleteFromStore, getFromStore } from "./localStorage";
import { decryptToken, encryptToken } from "./Encryption";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
}

interface StoreState {
  auth: AuthState | null;
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

type MyPersist = (
  config: StateCreator<StoreState>,
  options: PersistOptions<StoreState>
) => StateCreator<StoreState>;

const useStore = create<StoreState>()(
  devtools(
    persist(
      (set) => ({
        auth: null,
        hasHydrated: false,
        setHasHydrated: (value: boolean) => set({ hasHydrated: value }),
        login: (user, accessToken, refreshToken) => {
          set({ auth: { user, accessToken, refreshToken } });
        },
        logout: () => {
          set({ auth: null });
          localStorage.removeItem("echis");
        },
      }),
      {
        name: "echis",
        storage: {
          getItem: (key: string) => {
            const encryptedValue = localStorage.getItem(key);
            if (encryptedValue) {
              const decryptedValue = decryptToken(encryptedValue);
              return decryptedValue ? JSON.parse(decryptedValue) : null;
            }
            return null;
          },
          setItem: (key: string, value: any) => {
            const encryptedValue = encryptToken(JSON.stringify(value));
            localStorage.setItem(key, encryptedValue);
          },
          removeItem: (key: string) => {
            localStorage.removeItem(key);
          },
        },
        onRehydrateStorage: () => (state) => {
          if (state?.setHasHydrated) {
            state.setHasHydrated(true);
          }
        },
      } as PersistOptions<StoreState>
    )
  )
);

export default useStore;
