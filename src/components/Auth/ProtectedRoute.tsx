'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

interface ProtectedRouteProps {
  children: React.ReactNode
}

/**
 * ProtectedRoute component - redirects to login if user is not authenticated
 * Saves the intended destination to redirect back after login
 * Checks localStorage directly to avoid hydration delays
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, user, _hasHydrated } = useAuthStore()
  const [hasChecked, setHasChecked] = useState(false)

  useEffect(() => {
    // Check localStorage directly first (fast path)
    if (typeof window !== 'undefined') {
      const authToken = localStorage.getItem('auth_token')
      
      if (!authToken) {
        // No token, definitely not authenticated - redirect immediately
        if (pathname !== '/login') {
          sessionStorage.setItem('intendedDestination', pathname)
        }
        router.replace('/login')
        return
      }
      
      // Token exists, wait for hydration to confirm
      setHasChecked(true)
    } else {
      setHasChecked(true)
    }
  }, [pathname, router])

  useEffect(() => {
    // After hydration, double-check auth state
    if (_hasHydrated && hasChecked) {
      if (!isAuthenticated || !user) {
        // Hydrated and confirmed not authenticated
        if (typeof window !== 'undefined' && pathname !== '/login') {
          sessionStorage.setItem('intendedDestination', pathname)
        }
        router.replace('/login')
      }
    }
  }, [_hasHydrated, isAuthenticated, user, router, pathname, hasChecked])

  // If we have a token but hydration isn't complete, allow through
  // (hydration will confirm the state)
  if (typeof window !== 'undefined') {
    const hasToken = !!localStorage.getItem('auth_token')
    if (hasToken && !_hasHydrated) {
      return <>{children}</>
    }
  }

  // Show loading only if we're still checking and no token
  if (!hasChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  // After hydration, if not authenticated, redirect (handled in useEffect)
  if (_hasHydrated && (!isAuthenticated || !user)) {
    return null
  }

  // Authenticated and hydrated, allow through
  return <>{children}</>
}

