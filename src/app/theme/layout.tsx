import { MainLayout } from '@/components/Layout/MainLayout'

export default function ThemeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <MainLayout>{children}</MainLayout>
}

