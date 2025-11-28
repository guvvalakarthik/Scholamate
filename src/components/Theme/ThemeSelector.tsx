'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Monitor, ChevronDown } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { Theme } from '@/types'
import { cn } from '@/utils'

export function ThemeSelector() {
  const { theme, setTheme } = useThemeStore()
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const themes: { value: Theme; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ]

  const currentTheme = themes.find((t) => t.value === theme) || themes[0]
  const CurrentIcon = currentTheme.icon

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && 
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return

      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleThemeSelect = (themeValue: Theme) => {
    setTheme(themeValue)
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={handleToggle}
        aria-label={`Theme selector. Current theme: ${currentTheme.label}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg',
          'bg-background border border-border',
          'hover:bg-accent/10 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
          'shadow-sm hover:shadow-md transition-shadow'
        )}
      >
        <CurrentIcon className="w-4 h-4" aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">{currentTheme.label}</span>
        <span className="sr-only">Theme: {currentTheme.label}</span>
        <ChevronDown 
          className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} 
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              role="menu"
              aria-label="Theme options"
              aria-orientation="vertical"
              className={cn(
                'absolute top-full mt-2 right-0 z-50',
                'bg-card border border-border rounded-lg shadow-lg',
                'overflow-hidden min-w-[150px]'
              )}
            >
              {themes.map((themeOption) => {
                const Icon = themeOption.icon
                const isSelected = theme === themeOption.value

                return (
                  <button
                    key={themeOption.value}
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleThemeSelect(themeOption.value)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-left',
                      'hover:bg-accent/10 transition-colors',
                      'focus:outline-none focus:bg-accent/10 focus:ring-2 focus:ring-primary-500',
                      isSelected && 'bg-primary/10 text-primary'
                    )}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="text-sm font-medium">{themeOption.label}</span>
                    {isSelected && <span className="sr-only">(selected)</span>}
                  </button>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

