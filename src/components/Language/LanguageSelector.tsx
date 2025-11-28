'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Languages, ChevronDown } from 'lucide-react'
import { useI18nStore } from '@/store/i18nStore'
import { SUPPORTED_LANGUAGES, Language } from '@/config/i18n.config'
import { cn } from '@/utils'

export function LanguageSelector() {
  const { language, setLanguage, getSupportedLanguages } = useI18nStore()
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const languages = getSupportedLanguages()
  const currentLanguage = languages.find(lang => lang.code === language) || languages[0]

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

  const handleLanguageSelect = (langCode: Language) => {
    setLanguage(langCode)
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Language selector. Current: ${currentLanguage.nativeName}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg',
          'bg-background border border-border',
          'hover:bg-accent/10 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
          'shadow-sm hover:shadow-md transition-shadow'
        )}
      >
        <Languages className="w-4 h-4" aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">
          {currentLanguage.flag} {currentLanguage.code.toUpperCase()}
        </span>
        <span className="sr-only">Language: {currentLanguage.nativeName}</span>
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
              aria-label="Language options"
              aria-orientation="vertical"
              className={cn(
                'absolute top-full mt-2 right-0 z-50',
                'bg-card border border-border rounded-lg shadow-lg',
                'overflow-hidden min-w-[200px]'
              )}
            >
              {languages.map((lang) => {
                const isSelected = language === lang.code

                return (
                  <button
                    key={lang.code}
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-left',
                      'hover:bg-accent/10 transition-colors',
                      'focus:outline-none focus:bg-accent/10 focus:ring-2 focus:ring-primary-500',
                      isSelected && 'bg-primary/10 text-primary'
                    )}
                  >
                    <span className="text-lg">{lang.flag || '🌐'}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{lang.nativeName}</div>
                      <div className="text-xs text-muted-foreground">{lang.name}</div>
                    </div>
                    {isSelected && (
                      <span className="sr-only">(selected)</span>
                    )}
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

