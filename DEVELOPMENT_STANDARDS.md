# Development Standards & Guidelines

## 🎯 Core Principles

### 1. **Internationalization (i18n) - ALWAYS REQUIRED**
- **MUST** use `useI18nStore()` hook for all user-facing text
- **MUST** use translation keys instead of hardcoded strings
- **MUST** add translations to `src/config/i18n.config.ts` for new text
- **MUST** use `t()` function for all labels, buttons, messages, etc.

**Example:**
```tsx
import { useI18nStore } from '@/store/i18nStore'

function MyComponent() {
  const { t } = useI18nStore()
  
  return (
    <button>{t('common.save')}</button>
  )
}
```

**Adding New Translations:**
```typescript
// In src/config/i18n.config.ts
export const translations = {
  en: {
    'common.save': 'Save',
    // ... more translations
  },
  hi: {
    'common.save': 'सहेजें',
    // ... more translations
  }
}
```

### 2. **Offline Support & Sync - ALWAYS REQUIRED**
- **MUST** implement offline detection using `networkManager`
- **MUST** queue requests when offline using `networkManager.queueRequest()`
- **MUST** implement auto-sync when connection is restored
- **MUST** show network status indicator
- **MUST** handle offline state gracefully with user feedback

**Example:**
```tsx
import { networkManager } from '@/utils'
import { useEffect, useState } from 'react'

function MyComponent() {
  const [isOnline, setIsOnline] = useState(true)
  
  useEffect(() => {
    const unsubscribe = networkManager.onStatusChange((online) => {
      setIsOnline(online)
      if (online) {
        // Auto-sync queued requests
        // ApiClient will handle this automatically
      }
    })
    return unsubscribe
  }, [])
  
  // Use apiClient which automatically handles offline queuing
  const handleSubmit = async () => {
    const response = await apiClient.post('/endpoint', data)
    // Handles offline automatically
  }
}
```

### 3. **WCAG 2.0 Accessibility - ALWAYS REQUIRED**
- **MUST** add ARIA labels to all interactive elements
- **MUST** implement keyboard navigation (Tab, Enter, Escape)
- **MUST** provide focus management and visible focus indicators
- **MUST** use semantic HTML elements
- **MUST** add skip links for screen readers
- **MUST** announce errors to screen readers (`role="alert"`)
- **MUST** use `sr-only` class for screen reader only content

**Checklist:**
- [ ] All buttons have `aria-label`
- [ ] All inputs have `aria-describedby` for errors
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Focus indicators visible
- [ ] Semantic HTML (nav, main, aside, etc.)
- [ ] Error announcements (`role="alert"`)
- [ ] Skip links for main content

### 4. **TypeScript - ALWAYS REQUIRED**
- **MUST** use TypeScript for all files
- **MUST** define proper types/interfaces
- **MUST** avoid `any` type (use `unknown` if needed)
- **MUST** export types from `@/types`

### 5. **Modern React/Next.js Practices**
- **MUST** use functional components with hooks
- **MUST** use App Router patterns (Next.js 13+)
- **MUST** use `'use client'` for client components
- **MUST** implement proper error boundaries
- **MUST** use proper loading states

### 6. **Component Structure**
- **MUST** create reusable components
- **MUST** follow single responsibility principle
- **MUST** use proper prop types
- **MUST** add proper documentation

### 7. **State Management**
- **MUST** use Zustand for global state
- **MUST** use local state for component-specific state
- **MUST** persist important state (user preferences, etc.)

### 8. **Styling**
- **MUST** use Tailwind CSS utility classes
- **MUST** use `cn()` utility for conditional classes
- **MUST** follow responsive design patterns
- **MUST** use theme-aware colors (primary, secondary, etc.)

### 9. **API Integration**
- **MUST** use `apiClient` from `@/lib/api/apiClient`
- **MUST** handle errors properly
- **MUST** show loading states
- **MUST** handle offline scenarios
- **MUST** use proper TypeScript types for API responses

### 10. **Performance**
- **MUST** use `debounce` or `throttle` for expensive operations
- **MUST** implement proper loading states
- **MUST** optimize images and assets
- **MUST** use proper code splitting

## 📋 Implementation Checklist

When creating a new component or feature, ensure:

### ✅ Pre-Development
- [ ] Design includes i18n support
- [ ] Design includes offline support
- [ ] Accessibility requirements identified

### ✅ Development
- [ ] All text uses `t()` function from i18n
- [ ] Translations added to `i18n.config.ts`
- [ ] Offline detection implemented
- [ ] API calls use `apiClient` (handles offline automatically)
- [ ] Network status indicator added if needed
- [ ] WCAG 2.0 accessibility implemented
- [ ] TypeScript types defined
- [ ] Proper error handling
- [ ] Loading states implemented
- [ ] Responsive design implemented

### ✅ Testing
- [ ] Tested with different languages
- [ ] Tested offline functionality
- [ ] Tested keyboard navigation
- [ ] Tested with screen reader
- [ ] Tested error scenarios
- [ ] Tested loading states

## 🔧 Quick Reference

### i18n Hook
```tsx
import { useI18nStore } from '@/store/i18nStore'

const { t, language, setLanguage } = useI18nStore()
```

### Network Status
```tsx
import { networkManager } from '@/utils'

const [isOnline, setIsOnline] = useState(true)

useEffect(() => {
  const unsubscribe = networkManager.onStatusChange((online) => {
    setIsOnline(online)
  })
  return unsubscribe
}, [])
```

### API Client (Auto Offline Support)
```tsx
import { apiClient } from '@/lib/api/apiClient'

// Automatically handles offline queuing
const response = await apiClient.post('/endpoint', data)
```

### Accessibility
```tsx
<button
  aria-label={t('button.save')}
  aria-describedby="error-message"
  className="focus:ring-2 focus:ring-primary-500"
>
  {t('button.save')}
</button>
```

## 📝 Notes

- **Always** check if feature needs i18n
- **Always** check if feature needs offline support
- **Always** verify WCAG 2.0 compliance
- **Always** use TypeScript
- **If unsure**, ask or check existing implementations

## 🚨 Common Mistakes to Avoid

1. ❌ Hardcoding strings instead of using `t()`
2. ❌ Not implementing offline support for API calls
3. ❌ Missing ARIA labels
4. ❌ Not handling keyboard navigation
5. ❌ Using `any` type
6. ❌ Not showing network status
7. ❌ Not handling errors gracefully
8. ❌ Not implementing loading states

---

**Remember: i18n + Offline Support + Accessibility = Standard Requirements**

