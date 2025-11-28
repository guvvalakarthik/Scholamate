'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, ChevronDown } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { ColorPreset, COLOR_PRESETS } from '@/store/themeStore'
import { cn } from '@/utils'

export function ColorSelector() {
  const { colorPreset, customColor, setColorPreset, setCustomColor } = useThemeStore()
  const [isOpen, setIsOpen] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const colorPickerRef = useRef<HTMLInputElement>(null)

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && 
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setShowColorPicker(false)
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
        setShowColorPicker(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handlePresetSelect = (preset: ColorPreset) => {
    setColorPreset(preset)
    setIsOpen(false)
    setShowColorPicker(false)
    buttonRef.current?.focus()
  }

  const handleCustomColorChange = (color: string) => {
    setCustomColor(color)
  }

  const currentPresetName = COLOR_PRESETS[colorPreset]?.name || 'Custom'

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Color selector. Current: ${currentPresetName}`}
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
        <div 
          className="w-4 h-4 rounded-full border-2 border-border"
          style={{ backgroundColor: colorPreset === 'custom' ? customColor : COLOR_PRESETS[colorPreset]?.primary }}
          aria-hidden="true"
        />
        <Palette className="w-4 h-4" aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">{currentPresetName}</span>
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
              onClick={() => {
                setIsOpen(false)
                setShowColorPicker(false)
              }}
              aria-hidden="true"
            />
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              role="menu"
              aria-label="Color options"
              className={cn(
                'absolute top-full mt-2 right-0 z-50',
                'bg-card border border-border rounded-lg shadow-lg',
                'overflow-hidden min-w-[280px]'
              )}
            >
              {/* Preset Colors */}
              <div className="p-4 border-b border-border">
                <h3 className="text-sm font-semibold mb-3">Preset Colors</h3>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(COLOR_PRESETS).filter(([key]) => key !== 'custom').map(([key, preset]) => {
                    const presetKey = key as ColorPreset
                    const isSelected = colorPreset === presetKey

                    return (
                      <button
                        key={key}
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => handlePresetSelect(presetKey)}
                        className={cn(
                          'w-full aspect-square rounded-lg border-2 transition-all',
                          'hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-500',
                          isSelected 
                            ? 'border-primary ring-2 ring-primary ring-offset-2' 
                            : 'border-border hover:border-primary/50'
                        )}
                        style={{ backgroundColor: preset.primary }}
                        aria-label={`Select ${preset.name} color`}
                        title={preset.name}
                      >
                        {isSelected && (
                          <span className="sr-only">(selected)</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Custom Color Picker */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Custom Color</h3>
                  <button
                    onClick={() => setShowColorPicker(!showColorPicker)}
                    className={cn(
                      'text-xs px-2 py-1 rounded transition-colors',
                      'hover:bg-accent/10',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500'
                    )}
                    aria-expanded={showColorPicker}
                  >
                    {showColorPicker ? 'Hide' : 'Show'} Picker
                  </button>
                </div>
                
                {showColorPicker && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <input
                        ref={colorPickerRef}
                        type="color"
                        value={colorPreset === 'custom' ? customColor : COLOR_PRESETS[colorPreset]?.primary}
                        onChange={(e) => handleCustomColorChange(e.target.value)}
                        className="w-16 h-16 rounded-lg border-2 border-border cursor-pointer"
                        aria-label="Custom color picker"
                      />
                      <div className="flex-1">
                        <input
                          type="text"
                          value={colorPreset === 'custom' ? customColor : COLOR_PRESETS[colorPreset]?.primary}
                          onChange={(e) => {
                            if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                              handleCustomColorChange(e.target.value)
                            }
                          }}
                          placeholder="#000000"
                          className={cn(
                            'w-full px-3 py-2 rounded-lg border',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500',
                            'bg-background border-border'
                          )}
                          aria-label="Hex color code"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => handlePresetSelect('custom')}
                      className={cn(
                        'w-full px-3 py-2 rounded-lg border-2 transition-all',
                        'hover:bg-accent/10',
                        'focus:outline-none focus:ring-2 focus:ring-primary-500',
                        colorPreset === 'custom'
                          ? 'border-primary bg-primary/10'
                          : 'border-border'
                      )}
                    >
                      Apply Custom Color
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

