import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { seedTransactions } from '../data/seed'

const defaultFilters = {
  type: 'all',
  category: 'all',
}

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: seedTransactions,
      filters: defaultFilters,
      role: 'admin',
      theme: 'dark',
      sortBy: 'date-desc',
      isSidebarCollapsed: false,
      isBooting: true,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),
      clearFilters: () => set({ filters: defaultFilters, sortBy: 'date-desc' }),
      setRole: (role) => set({ role }),
      setSortBy: (sortBy) => set({ sortBy }),
      toggleSidebar: () =>
        set((state) => ({
          isSidebarCollapsed: !state.isSidebarCollapsed,
        })),
      setSidebarCollapsed: (value) => set({ isSidebarCollapsed: value }),
      finishBoot: () => set({ isBooting: false }),
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [transaction, ...state.transactions],
        })),
      updateTransaction: (transaction) =>
        set((state) => ({
          transactions: state.transactions.map((item) =>
            item.id === transaction.id ? transaction : item,
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((item) => item.id !== id),
        })),
    }),
    {
      name: 'premium-finance-dashboard',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        filters: state.filters,
        role: state.role,
        theme: state.theme,
        sortBy: state.sortBy,
        isSidebarCollapsed: state.isSidebarCollapsed,
      }),
    },
  ),
)
