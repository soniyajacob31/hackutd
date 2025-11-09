import { create } from "zustand"
import type { AuthSession, Vendor } from "./types"

interface AppState {
  // Auth State
  session: AuthSession | null
  setSession: (session: AuthSession | null) => void
  switchRole: (role: "admin" | "vendor") => void
  logout: () => void

  // Vendor State
  vendorDraft: Partial<Vendor> | null
  setVendorDraft: (draft: Partial<Vendor>) => void

  // Theme State
  theme: "dark" | "light"
  toggleTheme: () => void
}

export const useAppStore = create<AppState>((set) => ({
  // Auth
  session: null,
  setSession: (session) => set({ session }),
  switchRole: (role) =>
    set((state) => {
      if (state.session?.user) {
        return {
          session: {
            ...state.session,
            user: { ...state.session.user, role },
          },
        }
      }
      return state
    }),
  logout: () => set({ session: null, vendorDraft: null }),

  // Vendor
  vendorDraft: null,
  setVendorDraft: (draft) => set({ vendorDraft: draft }),

  // Theme
  theme: "dark",
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
}))
