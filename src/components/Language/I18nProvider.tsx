'use client'

import { useEffect } from 'react'
import { useI18nStore } from '@/store/i18nStore'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { language } = useI18nStore()

  useEffect(() => {
    // Set HTML lang attribute for accessibility and SEO
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language
    }
  }, [language])

  return <>{children}</>
}

