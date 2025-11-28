'use client'

import { useToastContext } from '@/components/Providers/ToastProvider'

export function useToast() {
  return useToastContext()
}

