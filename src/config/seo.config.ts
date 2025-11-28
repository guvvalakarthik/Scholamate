/**
 * SEO Configuration
 * Centralized SEO metadata following OpenAPI/SWAG 2.0 standards
 */

export interface SeoMetadata {
  title: string
  description: string
  keywords?: string[]
  openGraph?: {
    title: string
    description: string
    type: 'website' | 'article'
    url?: string
    images?: Array<{
      url: string
      width?: number
      height?: number
      alt?: string
    }>
  }
  twitter?: {
    card: 'summary' | 'summary_large_image'
    title?: string
    description?: string
    images?: string[]
  }
  robots?: {
    index?: boolean
    follow?: boolean
  }
}

export const DEFAULT_SEO: SeoMetadata = {
  title: 'Scholmante - Modern School Management Platform',
  description: 'A modern, comprehensive school management platform with beautiful UI, smooth animations, and powerful features for managing courses, students, and academic operations.',
  keywords: [
    'school management',
    'education platform',
    'student management',
    'course management',
    'academic system',
    'school administration',
  ],
  openGraph: {
    title: 'Scholmante - Modern School Management Platform',
    description: 'A modern, comprehensive school management platform with beautiful UI and powerful features.',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Scholmante Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scholmante - Modern School Management Platform',
    description: 'A modern, comprehensive school management platform with beautiful UI and powerful features.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const PAGE_SEO: Record<string, SeoMetadata> = {
  login: {
    title: 'Login - Scholmante',
    description: 'Sign in to your Scholmante account to access your school management dashboard.',
    robots: {
      index: false,
      follow: false,
    },
  },
  dashboard: {
    title: 'Dashboard - Scholmante',
    description: 'View your school management dashboard with courses, students, and analytics.',
    robots: {
      index: false,
      follow: false,
    },
  },
  theme: {
    title: 'Theme Showcase - Scholmante',
    description: 'Explore all design tokens, components, and styling options available in Scholmante.',
    robots: {
      index: false,
      follow: false,
    },
  },
  notFound: {
    title: 'Page Not Found - Scholmante',
    description: 'The page you are looking for could not be found.',
    robots: {
      index: false,
      follow: false,
    },
  },
}

