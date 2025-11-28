/**
 * Centralized API Configuration
 * 
 * This is the SINGLE SOURCE OF TRUTH for API base URL.
 * To change the base URL, update NEXT_PUBLIC_API_BASE_URL environment variable
 * or modify the default value below.
 * 
 * Example:
 * - Login endpoint: ${API_BASE_URL}/auth/login
 * - All API calls use this base URL automatically
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api'

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  TIMEOUT: 30000, // 30 seconds
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
} as const

/**
 * API Endpoints
 * Centralized endpoint definitions following RESTful conventions and OpenAPI standards
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    GET_CURRENT_USER: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
  },
  COURSES: {
    BASE: '/courses',
    BY_ID: (id: string) => `/courses/${id}`,
  },
  STUDENTS: {
    BASE: '/students',
    BY_ID: (id: string) => `/students/${id}`,
  },
} as const

/**
 * Helper function to build full API URL
 * @param endpoint - API endpoint path (e.g., '/auth/login')
 * @returns Full URL string (e.g., 'http://localhost:8080/api/auth/login')
 */
export function buildApiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint
  const baseUrl = API_CONFIG.BASE_URL.endsWith('/') 
    ? API_CONFIG.BASE_URL.slice(0, -1) 
    : API_CONFIG.BASE_URL
  
  return `${baseUrl}/${cleanEndpoint}`
}

