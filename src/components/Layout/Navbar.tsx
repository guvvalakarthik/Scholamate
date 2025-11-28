'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Bell, Search, User, Settings, LogOut, BookOpen, GraduationCap, ChevronDown } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { useI18nStore } from '@/store/i18nStore'
import { ThemeSelector } from '@/components/Theme/ThemeSelector'
import { ColorSelector } from '@/components/Theme/ColorSelector'
import { LanguageSelector } from '@/components/Language/LanguageSelector'
import { cn, getEffectiveTheme } from '@/utils'
import { NavbarTheme } from '@/types'

interface NavbarProps {
  onMenuClick?: () => void
  sidebarOpen?: boolean
}

export function Navbar({ onMenuClick, sidebarOpen = true }: NavbarProps) {
  const { user, logout } = useAuthStore()
  const { navbarTheme, effectiveTheme } = useThemeStore()
  const { t } = useI18nStore()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const userMenuButtonRef = useRef<HTMLButtonElement>(null)

  const getNavbarTheme = (): 'light' | 'dark' => {
    if (navbarTheme === 'auto') {
      return effectiveTheme
    }
    if (navbarTheme === 'system') {
      return getEffectiveTheme('system')
    }
    return navbarTheme
  }

  const navbarThemeClass = getNavbarTheme()

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside)
      // Focus management: focus first item when menu opens
      const firstButton = userMenuRef.current?.querySelector('button')
      firstButton?.focus()
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showUserMenu])

  // Keyboard navigation for user menu
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!showUserMenu) return

      if (event.key === 'Escape') {
        setShowUserMenu(false)
        userMenuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [showUserMenu])

  const handleUserMenuToggle = () => {
    setShowUserMenu(!showUserMenu)
  }

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    // Redirect to login page after logout
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  }

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={cn(
        'fixed top-0 z-50 border-b transition-all duration-300 h-16',
        sidebarOpen ? 'lg:left-64 lg:w-[calc(100%-16rem)]' : 'lg:left-16 lg:w-[calc(100%-4rem)]',
        'w-full',
        navbarThemeClass === 'dark'
          ? 'bg-gray-900/95 backdrop-blur-md border-primary/20 text-gray-100'
          : 'bg-white/95 backdrop-blur-md border-primary/20 text-gray-900',
        'shadow-lg shadow-primary/5'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuClick}
              aria-label="Toggle navigation menu"
              aria-expanded="false"
              className={cn(
                'p-2 rounded-lg transition-colors',
                'hover:bg-accent/10',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                'lg:hidden', // Hide on desktop, sidebar has its own toggle
                navbarThemeClass === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              )}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

              {/* Show school name/icon only when sidebar is collapsed on desktop */}
              {!sidebarOpen && (
                <div className="hidden lg:flex items-center gap-2">
                  <GraduationCap 
                    className="w-6 h-6 text-primary" 
                    aria-hidden="true"
                  />
                  <span className="text-xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
                    Scholmante
                  </span>
                  <span className="sr-only">Scholmante School Management Platform</span>
                </div>
              )}
              {/* Show school name/icon on mobile always */}
              <div className="flex lg:hidden items-center gap-2">
                <GraduationCap 
                  className="w-6 h-6 text-primary" 
                  aria-hidden="true"
                />
                <span className="text-xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
                  Scholmante
                </span>
                <span className="sr-only">Scholmante School Management Platform</span>
              </div>
          </div>

          {/* Center Section - Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <label htmlFor="navbar-search" className="sr-only">
              {t('common.search')}
            </label>
            <div className="relative w-full">
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary" 
                aria-hidden="true"
              />
              <input
                id="navbar-search"
                type="search"
                placeholder={t('common.search')}
                aria-label={t('common.search')}
                  className={cn(
                    'w-full pl-10 pr-4 py-2 rounded-lg border transition-all',
                    'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
                    'hover:border-primary hover:shadow-sm',
                    navbarThemeClass === 'dark'
                      ? 'bg-gray-800/50 border-gray-700 text-gray-100 placeholder-gray-400'
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
                  )}
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <ColorSelector />
            <LanguageSelector />
            <ThemeSelector />

            <button
              aria-label={t('common.notifications')}
              aria-describedby="notification-badge"
              className={cn(
                'p-2 rounded-lg transition-all relative',
                'hover:bg-primary/10 hover:scale-105',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                navbarThemeClass === 'dark' ? 'hover:bg-primary/20' : 'hover:bg-primary/10'
              )}
            >
              <Bell className="w-5 h-5 text-primary" aria-hidden="true" />
              <span 
                id="notification-badge"
                className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
                aria-label="New notification"
              >
                <span className="sr-only">New notification</span>
              </span>
            </button>

            <div className="relative" ref={userMenuRef}>
              <button
                ref={userMenuButtonRef}
                onClick={handleUserMenuToggle}
                aria-label={`User menu for ${user?.name || 'User'}`}
                aria-expanded={showUserMenu}
                aria-haspopup="true"
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg',
                    'transition-all hover:scale-105',
                    'hover:bg-primary/10 hover:shadow-sm',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                    navbarThemeClass === 'dark' ? 'hover:bg-primary/20' : 'hover:bg-primary/10'
                  )}
              >
                    <div
                      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-primary/30"
                      aria-hidden="true"
                    >
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  <span className="hidden sm:block text-sm font-medium">{user?.name || 'User'}</span>
                  <span className="sr-only">Open user menu</span>
                  <ChevronDown
                    className={cn('w-4 h-4 text-primary transition-transform', showUserMenu && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>

              <AnimatePresence>
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                      aria-hidden="true"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      role="menu"
                      aria-label="User menu"
                      aria-orientation="vertical"
                      className={cn(
                        'absolute top-full mt-2 right-0 z-50',
                        'bg-card border border-border rounded-lg shadow-lg',
                        'min-w-[200px] overflow-hidden'
                      )}
                    >
                      <div className={cn('px-4 py-3 border-b border-border')} role="none">
                        <p className="text-sm font-semibold">{user?.name || 'User'}</p>
                        <p className="text-xs text-muted-foreground">{user?.email || ''}</p>
                      </div>
                      <div className="py-1" role="group" aria-label="User actions">
                            <button
                              role="menuitem"
                              className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-primary/10 hover:text-primary transition-colors focus:outline-none focus:bg-primary/10 focus:ring-2 focus:ring-primary"
                            >
                              <User className="w-4 h-4 text-primary" aria-hidden="true" />
                              <span className="text-sm">{t('common.profile')}</span>
                            </button>
                            <button
                              role="menuitem"
                              className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-primary/10 hover:text-primary transition-colors focus:outline-none focus:bg-primary/10 focus:ring-2 focus:ring-primary"
                            >
                              <Settings className="w-4 h-4 text-primary" aria-hidden="true" />
                              <span className="text-sm">{t('nav.settings')}</span>
                            </button>
                            <button
                              role="menuitem"
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-red-500/10 text-red-600 dark:text-red-400 transition-colors focus:outline-none focus:bg-red-500/10 focus:ring-2 focus:ring-red-500"
                            >
                              <LogOut className="w-4 h-4" aria-hidden="true" />
                              <span className="text-sm">{t('common.logout')}</span>
                            </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

