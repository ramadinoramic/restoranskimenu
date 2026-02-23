'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserSession, Restaurant, MenuItem, Plan } from '@/types'
import { PLANS } from '@/lib/constants'

interface AppStore {
  // Auth
  user: UserSession | null
  setUser: (user: UserSession | null) => void

  // Restaurant
  restaurant: Restaurant | null
  setRestaurant: (restaurant: Restaurant | null) => void

  // Menu items
  items: MenuItem[]
  setItems: (items: MenuItem[]) => void
  addItem: (item: MenuItem) => void
  updateItem: (id: string, updates: Partial<MenuItem>) => void
  removeItem: (id: string) => void

  // Navigation
  currentPage: string
  setCurrentPage: (page: string) => void

  // Plan helpers
  getPlan: () => typeof PLANS.free
  isFree: () => boolean
  isAdmin: () => boolean

  // AI usage
  incrementAiUsage: () => void

  // Toast
  toast: { message: string; type: 'ok' | 'error' | 'warn'; onUndo?: () => void } | null
  showToast: (message: string, type?: 'ok' | 'error' | 'warn', onUndo?: () => void) => void
  clearToast: () => void

  // Upgrade modal
  upgradeFeature: string | null
  setUpgradeFeature: (feature: string | null) => void

  // Logout
  logout: () => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      setUser: (user) => set({ user }),

      // Restaurant
      restaurant: null,
      setRestaurant: (restaurant) => set({ restaurant }),

      // Menu items
      items: [],
      setItems: (items) => set({ items }),
      addItem: (item) => set((s) => ({ items: [item, ...s.items] })),
      updateItem: (id, updates) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, ...updates } : i)),
        })),
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      // Navigation
      currentPage: 'dash',
      setCurrentPage: (page) => set({ currentPage: page }),

      // Plan helpers
      getPlan: () => {
        const { user } = get()
        return PLANS[user?.plan || 'free'] || PLANS.free
      },
      isFree: () => get().user?.plan === 'free',
      isAdmin: () => get().user?.is_admin === true,

      // AI usage
      incrementAiUsage: () =>
        set((s) => ({
          user: s.user ? { ...s.user, ai_used: s.user.ai_used + 1 } : null,
        })),

      // Toast
      toast: null,
      showToast: (message, type = 'ok', onUndo) => {
        set({ toast: { message, type, onUndo } })
        setTimeout(() => set({ toast: null }), onUndo ? 6000 : 3000)
      },
      clearToast: () => set({ toast: null }),

      // Upgrade modal
      upgradeFeature: null,
      setUpgradeFeature: (feature) => set({ upgradeFeature: feature }),

      // Logout
      logout: () =>
        set({
          user: null,
          restaurant: null,
          items: [],
          currentPage: 'dash',
          toast: null,
          upgradeFeature: null,
        }),
    }),
    {
      name: 'menugen-store',
      partialize: (state) => ({
        user: state.user,
        restaurant: state.restaurant,
        items: state.items,
      }),
    }
  )
)
