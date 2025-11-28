import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { User } from '@/types'
import { networkManager } from '@/utils'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  _hasHydrated: boolean
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  logout: () => void
  setHasHydrated: (state: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      _hasHydrated: false,

      setUser: (user: User | null) => {
        set({ user, isAuthenticated: !!user })
      },

      setToken: (token: string | null) => {
        if (token && typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token)
        }
        set({ token })
      },

      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user')
          sessionStorage.removeItem('pending_login')
          // Clear any queued login requests
          try {
            const queuedRequests = networkManager.getQueuedRequests()
            queuedRequests.forEach((req) => {
              if (req.endpoint.includes('/auth/login')) {
                networkManager.removeFromQueue(req.id)
              }
            })
          } catch (error) {
            // Ignore errors if networkManager is not available
            console.warn('Could not clear queued requests on logout:', error)
          }
        }
        set({ user: null, token: null, isAuthenticated: false })
      },

      setHasHydrated: (state: boolean) => {
        set({ _hasHydrated: state })
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
)

