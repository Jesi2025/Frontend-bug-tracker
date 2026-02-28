import { create } from 'zustand'
import { BugFilters } from '@types/bug'

interface BugState {
  filters: BugFilters
  setFilters: (filters: BugFilters) => void
  clearFilters: () => void
}

const initialFilters: BugFilters = {
  status: undefined,
  priority: undefined,
  severity: undefined,
  assignedToId: undefined,
  reportedById: undefined,
  tags: undefined,
  search: undefined,
}

export const useBugStore = create<BugState>(set => ({
  filters: initialFilters,
  
  setFilters: filters =>
    set(state => ({
      filters: { ...state.filters, ...filters },
    })),
  
  clearFilters: () =>
    set({
      filters: initialFilters,
    }),
}))
