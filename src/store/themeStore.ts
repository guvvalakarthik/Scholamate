import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Theme, NavbarTheme, ColorPreset } from '@/types'
import { getEffectiveTheme, applyTheme, watchSystemTheme } from '@/utils'

/**
 * Color presets configuration
 */
const COLOR_PRESETS: Record<ColorPreset, { primary: string; secondary: string; name: string }> = {
  blue: { primary: '#3b82f6', secondary: '#8b5cf6', name: 'Blue' }, // Vibrant blue to purple
  purple: { primary: '#a855f7', secondary: '#ec4899', name: 'Purple' }, // Rich purple to pink
  green: { primary: '#10b981', secondary: '#14b8a6', name: 'Green' }, // Emerald to teal
  orange: { primary: '#f97316', secondary: '#f59e0b', name: 'Orange' }, // Orange to amber
  red: { primary: '#ef4444', secondary: '#f43f5e', name: 'Red' }, // Red to rose
  pink: { primary: '#ec4899', secondary: '#d946ef', name: 'Pink' }, // Pink to fuchsia
  indigo: { primary: '#6366f1', secondary: '#8b5cf6', name: 'Indigo' }, // Indigo to purple
  teal: { primary: '#14b8a6', secondary: '#06b6d4', name: 'Teal' }, // Teal to cyan
  custom: { primary: '#3b82f6', secondary: '#8b5cf6', name: 'Custom' },
}

/**
 * Apply color preset to CSS variables
 */
function applyColorPreset(preset: ColorPreset, customColor?: string): void {
  if (typeof document === 'undefined') return

  const colors = preset === 'custom' && customColor 
    ? hexToRgb(customColor) 
    : hexToRgb(COLOR_PRESETS[preset].primary)
  
  const secondaryColors = preset === 'custom' && customColor
    ? adjustColor(customColor, 30)
    : hexToRgb(COLOR_PRESETS[preset].secondary)

  if (colors) {
    document.documentElement.style.setProperty('--primary-h', colors.h.toString())
    document.documentElement.style.setProperty('--primary-s', `${colors.s}%`)
    document.documentElement.style.setProperty('--primary-l', `${colors.l}%`)
  }

  if (secondaryColors) {
    document.documentElement.style.setProperty('--secondary-h', secondaryColors.h.toString())
    document.documentElement.style.setProperty('--secondary-s', `${secondaryColors.s}%`)
    document.documentElement.style.setProperty('--secondary-l', `${secondaryColors.l}%`)
  }
}

/**
 * Convert hex to HSL
 */
function hexToRgb(hex: string): { h: number; s: number; l: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return null

  const r = parseInt(result[1], 16) / 255
  const g = parseInt(result[2], 16) / 255
  const b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

/**
 * Adjust color for secondary
 */
function adjustColor(hex: string, shift: number): { h: number; s: number; l: number } | null {
  const rgb = hexToRgb(hex)
  if (!rgb) return null
  
  return {
    h: (rgb.h + shift) % 360,
    s: rgb.s,
    l: rgb.l,
  }
}

export { COLOR_PRESETS, applyColorPreset }

interface ThemeState {
  theme: Theme
  navbarTheme: NavbarTheme
  effectiveTheme: 'light' | 'dark'
  colorPreset: ColorPreset
  customColor: string
  setTheme: (theme: Theme) => void
  setNavbarTheme: (theme: NavbarTheme) => void
  setColorPreset: (preset: ColorPreset) => void
  setCustomColor: (color: string) => void
  initTheme: () => void
}

let unsubscribe: (() => void) | null = null

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      navbarTheme: 'auto',
      effectiveTheme: 'light',
      colorPreset: 'blue',
      customColor: '#0ea5e9',

      setTheme: (theme: Theme) => {
        const effectiveTheme = getEffectiveTheme(theme)
        applyTheme(effectiveTheme)
        
        // Unsubscribe from previous system theme watcher
        if (unsubscribe) {
          unsubscribe()
          unsubscribe = null
        }

        // Subscribe to system theme changes if theme is system
        if (theme === 'system') {
          unsubscribe = watchSystemTheme((systemTheme) => {
            applyTheme(systemTheme)
            set({ effectiveTheme: systemTheme })
          })
        }

        set({ theme, effectiveTheme })
      },

      setNavbarTheme: (navbarTheme: NavbarTheme) => {
        set({ navbarTheme })
      },

      setColorPreset: (colorPreset: ColorPreset) => {
        const state = get()
        set({ colorPreset })
        // Apply immediately
        applyColorPreset(colorPreset, state.customColor)
      },

      setCustomColor: (customColor: string) => {
        set({ customColor, colorPreset: 'custom' })
        // Apply immediately
        applyColorPreset('custom', customColor)
      },

      initTheme: () => {
        const state = get()
        const effectiveTheme = getEffectiveTheme(state.theme)
        applyTheme(effectiveTheme)
        applyColorPreset(state.colorPreset, state.customColor)

        if (state.theme === 'system') {
          unsubscribe = watchSystemTheme((systemTheme) => {
            applyTheme(systemTheme)
            set({ effectiveTheme: systemTheme })
          })
        }

        set({ effectiveTheme })
      },
    }),
    {
      name: 'theme-storage',
    }
  )
)

