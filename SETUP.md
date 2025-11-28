# Scholmante Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd uktitle/scholmante
npm install
```

### 2. Environment Setup
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 3. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Features Implemented

✅ **Theme System**
- Light/Dark/System theme modes
- Independent navbar theme control
- Automatic system theme detection
- Smooth theme transitions

✅ **Authentication**
- Modern login page with animations
- Token-based authentication
- Secure API integration

✅ **Responsive Design**
- Mobile-first approach
- Optimized for mobile, tablet, and desktop
- Touch-friendly interactions
- Breakpoint-specific layouts

✅ **UI Components**
- Animated navbar with sidebar
- Theme selector dropdown
- Toast notifications
- Modern cards and buttons
- Gradient effects

✅ **API Integration**
- Centralized API client (`src/lib/api/apiClient.ts`)
- Automatic token injection
- Request/response interceptors
- Comprehensive error handling

✅ **Exception Handling**
- Custom exception classes
- User-friendly error messages
- Network error handling
- Toast notifications for errors

✅ **Pages**
- `/login` - Modern login page
- `/dashboard` - Dashboard with stats
- `/theme` - Theme showcase page

## Project Structure

```
scholmante/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── login/              # Login page
│   │   ├── dashboard/          # Dashboard page
│   │   ├── theme/              # Theme showcase
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Layout/             # Navbar, Sidebar, MainLayout
│   │   ├── Theme/              # ThemeProvider, ThemeSelector
│   │   ├── Providers/          # ToastProvider
│   │   └── ui/                 # UI components (Toast)
│   ├── lib/
│   │   ├── api/                # API client and services
│   │   └── exception/          # Exception handling
│   ├── store/                  # Zustand stores
│   ├── hooks/                  # Custom hooks
│   ├── types/                  # TypeScript types
│   └── utils/                  # Utility functions
├── public/                     # Static assets
└── package.json
```

## Key Files

### Theme System
- `src/store/themeStore.ts` - Theme state management
- `src/components/Theme/ThemeSelector.tsx` - Theme selector component
- `src/utils/theme.ts` - Theme utility functions

### API Integration
- `src/lib/api/apiClient.ts` - Centralized API client
- `src/lib/api/authApi.ts` - Authentication API
- `src/lib/exception/exceptionHandler.ts` - Error handling

### Layout Components
- `src/components/Layout/Navbar.tsx` - Top navigation bar
- `src/components/Layout/Sidebar.tsx` - Side navigation menu
- `src/components/Layout/MainLayout.tsx` - Main layout wrapper

## Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the color palette:
```typescript
colors: {
  primary: { ... },
  secondary: { ... },
  accent: { ... },
}
```

### Adding New API Endpoints
Create new files in `src/lib/api/` following the pattern:
```typescript
import { apiClient } from './apiClient'

export const yourApi = {
  getData: async () => {
    return apiClient.get('/your-endpoint')
  }
}
```

### Adding New Pages
Create new folders in `src/app/` with `page.tsx` files:
```
src/app/your-page/
  ├── page.tsx
  └── layout.tsx (optional)
```

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### Theme not applying
- Check browser console for errors
- Clear localStorage and refresh
- Ensure `ThemeProvider` wraps your app

### API calls failing
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings on backend
- Verify authentication token

### Styles not loading
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.ts` paths
- Verify `globals.css` is imported

## Next Steps

1. Connect to your backend API
2. Add more pages and features
3. Customize the color scheme
4. Add more animations and effects
5. Implement additional authentication flows

