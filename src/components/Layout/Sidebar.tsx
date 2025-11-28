'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  BookOpen,
  Users,
  Calendar,
  FileText,
  Settings,
  BarChart3,
  MessageSquare,
  Award,
  GraduationCap,
  School,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { useI18nStore } from '@/store/i18nStore'
import { cn, getEffectiveTheme } from '@/utils'
import { NavbarTheme } from '@/types'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  onToggle?: () => void
}

const menuItems = [
  { icon: Home, labelKey: 'nav.dashboard', href: '/dashboard' },
  { icon: BookOpen, labelKey: 'nav.courses', href: '/courses' },
  { icon: Users, labelKey: 'nav.students', href: '/students' },
  { icon: GraduationCap, labelKey: 'nav.teachers', href: '/teachers' },
  { icon: Calendar, labelKey: 'nav.holidays', href: '/holidays' },
  { icon: FileText, labelKey: 'nav.schedule', href: '/schedule' },
  { icon: FileText, labelKey: 'nav.assignments', href: '/assignments' },
  { icon: BarChart3, labelKey: 'nav.analytics', href: '/analytics' },
  { icon: MessageSquare, labelKey: 'nav.messages', href: '/messages' },
  { icon: Award, labelKey: 'nav.achievements', href: '/achievements' },
  { icon: Settings, labelKey: 'nav.settings', href: '/settings' },
  { icon: School, labelKey: 'nav.school', href: '/school' },
]

export function Sidebar({ isOpen, onClose, onToggle }: SidebarProps) {
  const { navbarTheme, effectiveTheme } = useThemeStore()
  const { t } = useI18nStore()
  const sidebarRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const getNavbarTheme = (): 'light' | 'dark' => {
    if (navbarTheme === 'auto') {
      return effectiveTheme
    }
    if (navbarTheme === 'system') {
      return getEffectiveTheme('system')
    }
    return navbarTheme
  }

  const sidebarThemeClass = getNavbarTheme()

  // Keyboard navigation - close on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return

      if (event.key === 'Escape') {
        onClose()
        closeButtonRef.current?.focus()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      // Focus first menu item when sidebar opens
      const firstLink = sidebarRef.current?.querySelector('a[href]')
      if (firstLink) {
        setTimeout(() => (firstLink as HTMLElement).focus(), 100)
      }
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />
            <motion.aside
              ref={sidebarRef}
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              role="complementary"
              aria-label="Main navigation"
              className={cn(
                'fixed left-0 top-0 h-full w-64 z-50 lg:hidden',
                'border-r shadow-xl',
                sidebarThemeClass === 'dark'
                  ? 'bg-gray-900 border-gray-800 text-gray-100'
                  : 'bg-white border-gray-200 text-gray-900'
              )}
            >
              <div className="flex flex-col h-full">
                {/* Header - School Name Section (matches navbar height) */}
                <div className="flex items-center justify-between px-4 border-b border-border h-16">
                    <div className="flex items-center gap-2">
                      <GraduationCap 
                        className="w-6 h-6 text-primary" 
                        aria-hidden="true"
                      />
                      <span className="text-lg font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
                        Scholmante
                      </span>
                      <span className="sr-only">Scholmante School Management Platform</span>
                    </div>
                  <button
                    ref={closeButtonRef}
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className={cn(
                      'p-1.5 rounded-lg transition-colors lg:hidden',
                      'hover:bg-accent/10',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                    )}
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Menu Items */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Main navigation">
                  <ul className="space-y-1" role="list">
                    {menuItems.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <li key={item.href} role="none">
                          <motion.a
                            href={item.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                                className={cn(
                                  'flex items-center gap-3 px-4 py-3 rounded-lg',
                                  'transition-all duration-200',
                                  'hover:bg-primary/10 hover:text-primary',
                                  'hover:translate-x-1',
                                  'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                                  'group'
                                )}
                            onClick={onClose}
                            aria-label={t(`Navigate to ${item.labelKey}`)}
                          >
                            <Icon 
                              className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" 
                              aria-hidden="true"
                            />
                            <span className="font-medium">{t(item.labelKey)}</span>
                          </motion.a>
                        </li>
                      )
                    })}
                  </ul>
                </nav>

                {/* Footer */}
                <div className={cn('p-4 border-t border-border')} role="region" aria-label="User information">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
                    <div 
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold"
                      aria-hidden="true"
                    >
                      S
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">School Admin</p>
                      <p className="text-xs text-muted-foreground truncate">admin@scholmante.edu</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        role="complementary"
        aria-label="Main navigation"
        className={cn(
          'hidden lg:flex lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:z-40',
          'border-r shadow-xl transition-all duration-300',
          isOpen ? 'lg:w-64' : 'lg:w-16',
          sidebarThemeClass === 'dark'
            ? 'bg-gray-900/95 backdrop-blur-md border-primary/20 text-gray-100'
            : 'bg-white/95 backdrop-blur-md border-primary/20 text-gray-900'
        )}
      >
        <div className={cn(
          'flex flex-col h-full w-full transition-all duration-300'
        )}>
          {/* Header - School Name Section (matches navbar height) */}
          <div className={cn(
            'flex items-center border-b border-border transition-all duration-300 relative group h-16',
            isOpen ? 'justify-between px-4' : 'justify-center px-3'
          )}>
            {isOpen ? (
              <>
                {/* Show logo and name when open */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <GraduationCap 
                        className="w-6 h-6 text-primary flex-shrink-0" 
                        aria-hidden="true"
                      />
                      <span className="text-lg font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent whitespace-nowrap">
                        Scholmante
                      </span>
                      <span className="sr-only">Scholmante School Management Platform</span>
                    </div>
                {onToggle && (
                  <button
                    onClick={onToggle}
                    aria-label="Collapse sidebar"
                    className={cn(
                      'ml-2 p-1.5 rounded-lg transition-colors flex-shrink-0',
                      'hover:bg-accent/10',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                    )}
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                )}
              </>
            ) : (
              <>
                    {/* Show icon when collapsed - name will be in navbar */}
                    <GraduationCap 
                      className="w-6 h-6 text-primary" 
                      aria-hidden="true"
                    />
                {onToggle && (
                  <button
                    onClick={onToggle}
                    aria-label="Expand sidebar"
                    className={cn(
                      'absolute top-2 -right-2 p-1.5 rounded-full transition-all z-10',
                      'hover:bg-accent/10 hover:scale-110',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                      'bg-white dark:bg-gray-900 border border-border shadow-md',
                      'opacity-0 group-hover:opacity-100'
                    )}
                    title="Expand sidebar"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </>
            )}
          </div>

          {/* Menu Items */}
          <nav className={cn(
            'flex-1 overflow-y-auto transition-all duration-300',
            isOpen ? 'p-4' : 'p-2'
          )} aria-label="Main navigation">
            <ul className={cn(
              'space-y-1',
              isOpen ? '' : 'flex flex-col items-center'
            )} role="list">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.href} role="none" className="w-full">
                    <a
                      href={item.href}
                          className={cn(
                            'flex items-center rounded-lg transition-all duration-200',
                            'hover:bg-primary/10 hover:text-primary',
                            'hover:shadow-md hover:shadow-primary/10',
                            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                            'group',
                            isOpen 
                              ? 'gap-3 px-4 py-3 hover:translate-x-1 hover:scale-[1.02]' 
                              : 'justify-center px-2 py-3 hover:scale-110'
                          )}
                      aria-label={isOpen ? t(`Navigate to ${item.labelKey}`) : t(item.labelKey)}
                      title={!isOpen ? t(item.labelKey) : undefined}
                    >
                      <Icon 
                        className={cn(
                          'group-hover:scale-110 transition-transform flex-shrink-0 text-primary',
                          isOpen ? 'w-5 h-5' : 'w-6 h-6'
                        )} 
                        aria-hidden="true"
                      />
                      {isOpen && (
                        <span className="font-medium whitespace-nowrap">{t(item.labelKey)}</span>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className={cn(
            'border-t border-border transition-all duration-300',
            isOpen ? 'p-4' : 'p-2'
          )} role="region" aria-label="User information">
            <div className={cn(
              'flex items-center rounded-lg bg-primary/10 transition-all duration-300',
              isOpen ? 'gap-3 p-3' : 'justify-center p-2'
            )}>
              <div 
                className={cn(
                  'rounded-full bg-primary flex items-center justify-center text-white font-semibold flex-shrink-0 shadow-lg shadow-primary/30',
                  isOpen ? 'w-10 h-10' : 'w-8 h-8'
                )}
                aria-hidden="true"
              >
                S
              </div>
              {isOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">School Admin</p>
                  <p className="text-xs text-muted-foreground truncate">admin@scholmante.edu</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

