'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Palette, Type, Layers, Sparkles, BookOpen, GraduationCap } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { ThemeSelector } from '@/components/Theme/ThemeSelector'
import { cn } from '@/utils'
import { NavbarTheme } from '@/types'

export default function ThemePage() {
  const { navbarTheme, setNavbarTheme } = useThemeStore()
  const [selectedColor, setSelectedColor] = useState<string>('primary')

  const headingSizes = [
    { name: 'H1', size: 'text-5xl', class: 'text-5xl font-bold' },
    { name: 'H2', size: 'text-4xl', class: 'text-4xl font-bold' },
    { name: 'H3', size: 'text-3xl', class: 'text-3xl font-bold' },
    { name: 'H4', size: 'text-2xl', class: 'text-2xl font-bold' },
    { name: 'H5', size: 'text-xl', class: 'text-xl font-semibold' },
    { name: 'H6', size: 'text-lg', class: 'text-lg font-semibold' },
  ]

  const textColors = [
    { name: 'Primary', color: 'text-primary-600 dark:text-primary-400' },
    { name: 'Secondary', color: 'text-secondary-600 dark:text-secondary-400' },
    { name: 'Accent', color: 'text-accent-600 dark:text-accent-400' },
    { name: 'Foreground', color: 'text-foreground' },
    { name: 'Muted', color: 'text-muted-foreground' },
  ]

  const colorPalette = [
    { name: 'Primary', colors: ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] },
    { name: 'Secondary', colors: ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] },
    { name: 'Accent', colors: ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] },
  ]

  const navbarThemes: { value: NavbarTheme; label: string }[] = [
    { value: 'auto', label: 'Auto (Follow Theme)' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ]

  const Card = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        'bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow',
        className
      )}
    >
      {children}
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Theme Showcase
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Explore all design tokens, components, and styling options
          </p>
        </motion.div>

        {/* Theme Selector */}
        <Card delay={0.1}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Theme Settings</h2>
              <p className="text-muted-foreground">Choose your preferred theme mode</p>
            </div>
            <ThemeSelector />
          </div>
        </Card>

        {/* Navbar Theme */}
        <Card delay={0.2}>
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Navbar Theme</h2>
              <p className="text-muted-foreground">Independent theme control for the navbar</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {navbarThemes.map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => setNavbarTheme(theme.value)}
                  className={cn(
                    'px-4 py-2 rounded-lg border transition-all',
                    navbarTheme === theme.value
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-card border-border hover:bg-accent/10'
                  )}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Color Palette */}
        <Card delay={0.3}>
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary-600" />
                Color Palette
              </h2>
              <p className="text-muted-foreground">All available color shades</p>
            </div>
            {colorPalette.map((palette) => (
              <div key={palette.name} className="space-y-3">
                <h3 className="text-lg font-semibold capitalize">{palette.name} Colors</h3>
                <div className="grid grid-cols-6 sm:grid-cols-11 gap-2">
                  {palette.colors.map((shade) => {
                    const colorClass = palette.name.toLowerCase() as 'primary' | 'secondary' | 'accent'
                    return (
                      <div key={shade} className="space-y-2">
                        <div
                          className={cn(
                            `w-full aspect-square rounded-lg border border-border`,
                            `bg-${colorClass}-${shade}`
                          )}
                        />
                        <p className="text-xs text-center text-muted-foreground">{shade}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Typography */}
        <Card delay={0.4}>
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Type className="w-6 h-6 text-primary-600" />
                Typography
              </h2>
              <p className="text-muted-foreground">Heading sizes and text styles</p>
            </div>
            <div className="space-y-4">
              {headingSizes.map((heading) => (
                <div key={heading.name} className="space-y-2">
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-mono text-muted-foreground w-16">{heading.name}</span>
                    <span className={cn(heading.class, 'text-foreground')}>
                      The quick brown fox jumps over the lazy dog
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Text Colors */}
        <Card delay={0.5}>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Text Colors</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {textColors.map((color) => (
                <div key={color.name} className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{color.name}</p>
                  <p className={cn('text-lg font-semibold', color.color)}>
                    Sample Text
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Cards */}
        <Card delay={0.6}>
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Layers className="w-6 h-6 text-primary-600" />
                Card Components
              </h2>
              <p className="text-muted-foreground">Different card styles and variations</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-primary-50 dark:bg-primary-950/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <h3 className="font-semibold text-primary-900 dark:text-primary-100 mb-2">Primary Card</h3>
                <p className="text-sm text-primary-700 dark:text-primary-300">
                  This is a primary themed card
                </p>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-950/20 border border-secondary-200 dark:border-secondary-800 rounded-lg p-4">
                <h3 className="font-semibold text-secondary-900 dark:text-secondary-100 mb-2">Secondary Card</h3>
                <p className="text-sm text-secondary-700 dark:text-secondary-300">
                  This is a secondary themed card
                </p>
              </div>
              <div className="bg-accent-50 dark:bg-accent-950/20 border border-accent-200 dark:border-accent-800 rounded-lg p-4">
                <h3 className="font-semibold text-accent-900 dark:text-accent-100 mb-2">Accent Card</h3>
                <p className="text-sm text-accent-700 dark:text-accent-300">
                  This is an accent themed card
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Buttons */}
        <Card delay={0.7}>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Primary
              </button>
              <button className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors">
                Secondary
              </button>
              <button className="px-6 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors">
                Accent
              </button>
              <button className="px-6 py-2 border border-border rounded-lg hover:bg-accent/10 transition-colors">
                Outline
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                Gradient
              </button>
            </div>
          </div>
        </Card>

        {/* Animations */}
        <Card delay={0.8}>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Animations</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-primary-100 dark:bg-primary-900/20 rounded-lg p-4 text-center cursor-pointer"
              >
                <p className="font-semibold">Hover Scale</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-secondary-100 dark:bg-secondary-900/20 rounded-lg p-4 text-center"
              >
                <p className="font-semibold">Float</p>
              </motion.div>
              <motion.div
                whileHover={{ rotate: 5 }}
                className="bg-accent-100 dark:bg-accent-900/20 rounded-lg p-4 text-center cursor-pointer"
              >
                <p className="font-semibold">Rotate</p>
              </motion.div>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-primary-100 dark:bg-primary-900/20 rounded-lg p-4 text-center"
              >
                <p className="font-semibold">Pulse</p>
              </motion.div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

