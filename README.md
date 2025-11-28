# Scholmante - Modern School Management Platform

A beautiful, modern school management platform built with Next.js 14, TypeScript, and Tailwind CSS following industry best practices.

## ✨ Features

### 🎨 Theme System
- **Light/Dark/System Theme**: Automatic theme switching based on system preferences
- **Independent Navbar Theme**: Control navbar theme separately from main theme
- **Smooth Transitions**: Beautiful animations when switching themes

### 🔐 Authentication
- Modern login page with smooth animations
- Secure API integration with centralized configuration
- Token-based authentication

### 📱 Responsive Design
- **100% Responsive**: Optimized for mobile, tablet, and desktop
- **Mobile-First**: Designed specifically for each breakpoint
- **Touch-Friendly**: Optimized for touch interactions

### 🎭 Animations & Effects
- Framer Motion animations
- Smooth hover effects
- Loading states
- Transition effects
- SVG graphics

### 🏗️ Architecture
- **Centralized API Configuration**: Single source of truth for API base URL
- **Centralized Utils**: All utility functions in one place
- **Exception Handling**: Comprehensive error handling
- **Type Safety**: Full TypeScript support
- **Modern Folder Structure**: Clean, organized codebase following naming conventions
- **SEO Optimized**: OpenAPI/SWAG 2.0 standards
- **404 Page**: Custom not found page

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file (copy from `.env.local.example`):
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

**Important**: The API base URL is configured in `src/config/api.config.ts`. To change it:
- Update `NEXT_PUBLIC_API_BASE_URL` in `.env.local` (recommended)
- Or modify the default value in `src/config/api.config.ts`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
scholmante/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── login/              # Login page
│   │   ├── dashboard/          # Dashboard page
│   │   ├── theme/              # Theme showcase
│   │   ├── not-found.tsx       # 404 page
│   │   ├── layout.tsx          # Root layout with SEO
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Layout/             # Layout components (Navbar, Sidebar)
│   │   ├── Theme/              # Theme components
│   │   ├── Providers/          # Context providers
│   │   └── ui/                 # UI components
│   ├── config/                 # Configuration files
│   │   ├── api.config.ts       # ⭐ Centralized API configuration
│   │   └── seo.config.ts       # SEO metadata
│   ├── lib/
│   │   ├── api/                # API client and services
│   │   └── exception/          # Exception handling
│   ├── store/                  # Zustand stores
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript types
│   └── utils/                  # ⭐ All utility functions (centralized)
│       ├── index.ts            # Utils export
│       ├── cn.util.ts          # Class name utility
│       ├── theme.util.ts       # Theme utilities
│       ├── date.util.ts        # Date formatting
│       ├── validation.util.ts  # Validation functions
│       └── performance.util.ts # Debounce/throttle
├── public/                     # Static assets
└── package.json
```

## 🔑 Key Features Breakdown

### 1. Centralized API Configuration
**Location**: `src/config/api.config.ts`

- Single source of truth for API base URL
- Change base URL in one place (environment variable or config file)
- All endpoints defined centrally
- Helper function `buildApiUrl()` for constructing full URLs

**Usage Example**:
```typescript
import { API_CONFIG, API_ENDPOINTS, buildApiUrl } from '@/config/api.config'

// API base URL
console.log(API_CONFIG.BASE_URL) // http://localhost:8080/api

// Endpoints
console.log(API_ENDPOINTS.AUTH.LOGIN) // /auth/login

// Build full URL
const fullUrl = buildApiUrl(API_ENDPOINTS.AUTH.LOGIN)
// Result: http://localhost:8080/api/auth/login
```

### 2. Centralized Utils
**Location**: `src/utils/index.ts`

All utility functions are exported from a single location:
- `cn()` - Class name merging
- `getSystemTheme()`, `getEffectiveTheme()`, `applyTheme()`, `watchSystemTheme()` - Theme utilities
- `formatDate()`, `formatDateTime()`, `formatTime()` - Date formatting
- `validateEmail()`, `validatePassword()`, `validatePhone()` - Validation
- `debounce()`, `throttle()` - Performance utilities

**Usage**:
```typescript
import { cn, validateEmail, formatDate } from '@/utils'
```

### 3. Theme System
- Theme selector component
- Light/Dark/System modes
- Independent navbar theme control
- Automatic system theme detection

### 4. API Integration
- Centralized `apiClient` using centralized config
- Automatic token injection
- Error handling
- Type-safe API responses

### 5. Exception Handling
- Custom exception classes
- User-friendly error messages
- Toast notifications
- Network error handling

### 6. SEO Optimization
- OpenAPI/SWAG 2.0 standards
- Meta tags configuration
- Open Graph support
- Twitter cards
- Robots directives

### 7. 404 Page
- Custom not found page
- Beautiful design
- Navigation links

## 📝 Naming Conventions

Following TypeScript/JavaScript best practices:
- **Files**: kebab-case (e.g., `api-client.ts`, `exception-handler.ts`)
- **Components**: PascalCase (e.g., `ThemeSelector.tsx`)
- **Functions**: camelCase (e.g., `getSystemTheme()`)
- **Types/Interfaces**: PascalCase (e.g., `ApiError`, `LoginRequest`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_CONFIG`, `API_ENDPOINTS`)

## 🔧 Customization

### Changing API Base URL

**Option 1** (Recommended): Environment variable
```env
# .env.local
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api
```

**Option 2**: Direct configuration
```typescript
// src/config/api.config.ts
const API_BASE_URL = 'https://api.yourdomain.com/api'
```

### Colors
Edit `tailwind.config.ts` to customize the color palette.

### Animations
Animations are defined in `tailwind.config.ts` and can be customized.

## 📄 Pages

### Login Page (`/login`)
- Modern, animated login form
- Gradient backgrounds
- Form validation
- Error handling

### Dashboard (`/dashboard`)
- Stats overview
- Activity feed
- Quick actions
- Responsive grid layout

### Theme Showcase (`/theme`)
- All design tokens
- Color palette
- Typography examples
- Component examples
- Animation demos

### 404 Page (`/not-found`)
- Custom not found page
- Beautiful design with animations
- Navigation options

## 🛠️ Build

```bash
npm run build
```

## 📚 Code Standards

- ✅ TypeScript strict mode
- ✅ ESLint configuration
- ✅ No deprecated code
- ✅ Proper error handling
- ✅ SEO optimization
- ✅ Accessibility considerations
- ✅ Performance optimizations
- ✅ Reusable components
- ✅ Centralized configuration

## 📄 License

MIT
