'use client'

import { MainLayout } from '@/components/Layout/MainLayout'
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute'

export default function TeachersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <MainLayout>{children}</MainLayout>
    </ProtectedRoute>
  )
}

