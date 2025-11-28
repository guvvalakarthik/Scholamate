/**
 * Theme Utility Functions
 * Handles theme detection, application, and system theme watching
 */

import { Theme } from '@/types'

/**
 * Get system theme preference
 * @returns 'light' or 'dark' based on system preference
 */
export function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Get effective theme from theme setting
 * @param theme - Theme setting (light, dark, or system)
 * @returns Effective theme ('light' or 'dark')
 */
export function getEffectiveTheme(theme: Theme): 'light' | 'dark' {
  if (theme === 'system') {
    return getSystemTheme()
  }
  return theme
}

/**
 * Apply theme to document root
 * @param theme - Theme to apply ('light' or 'dark')
 */
export function applyTheme(theme: 'light' | 'dark'): void {
  if (typeof document === 'undefined') return
  
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(theme)
}

/**
 * Watch for system theme changes
 * @param callback - Callback function when theme changes
 * @returns Cleanup function to unsubscribe
 */
export function watchSystemTheme(callback: (theme: 'light' | 'dark') => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const handleChange = (e: MediaQueryListEvent) => {
    callback(e.matches ? 'dark' : 'light')
  }

  mediaQuery.addEventListener('change', handleChange)
  return () => mediaQuery.removeEventListener('change', handleChange)
}

