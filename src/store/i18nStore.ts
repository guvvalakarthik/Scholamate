/**
 * Internationalization Store
 * Manages current language and translations
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Language, SUPPORTED_LANGUAGES, t as translate } from '@/config/i18n.config'

interface I18nState {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
  getSupportedLanguages: () => typeof SUPPORTED_LANGUAGES
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set, get) => ({
      language: 'en',
      
      setLanguage: (language: Language) => {
        set({ language })
      },
      
      t: (key: string) => {
        const { language } = get()
        return translate(key, language)
      },
      
      getSupportedLanguages: () => {
        return SUPPORTED_LANGUAGES
      },
    }),
    {
      name: 'i18n-storage',
    }
  )
)

