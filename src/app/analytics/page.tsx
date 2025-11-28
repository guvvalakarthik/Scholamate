'use client'

import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { useI18nStore } from '@/store/i18nStore'

export default function AnalyticsPage() {
  const { t } = useI18nStore()

  return (
    <div className="min-h-screen p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-primary/10 shadow-lg shadow-primary/10">
            <BarChart3 className="w-6 h-6 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
              {t('nav.analytics') || 'Analytics'}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              View comprehensive analytics and insights
            </p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-xl p-12 border border-gray-200 dark:border-gray-800 shadow-lg text-center"
      >
        <BarChart3 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Analytics Dashboard
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Analytics features coming soon...
        </p>
      </motion.div>
    </div>
  )
}

