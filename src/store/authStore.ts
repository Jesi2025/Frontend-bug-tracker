import { create } from 'zustand'
import { User } from '@types/bug'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: !!localStorage.getItem('auth_token'),
  
  setUser: user =>
    set({
      user,
      isAuthenticated: !!user,
    }),
  
  logout: () => {
    localStorage.removeItem('auth_token')
    set({
      user: null,
      isAuthenticated: false,
    })
  },
}))
