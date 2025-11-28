/**
 * Authentication API
 * All authentication-related API calls using centralized endpoints
 */

import { apiClient } from './apiClient'
import { API_ENDPOINTS } from '@/config/api.config'
import { User } from '@/types'

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  status: number
  message: string
  code: string
  data: {
    token: string
    type: string
    id: number
    email: string
    firstName: string
    lastName: string
    role: string
    schoolId: number
  }
  timestamp: string
  path: string
  method: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export const authApi = {
  login: async (credentials: LoginRequest) => {
    return apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials)
  },

  register: async (data: RegisterRequest) => {
    return apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.REGISTER, data)
  },

  logout: async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
    }
    return { success: true }
  },

  getCurrentUser: async () => {
    return apiClient.get<User>(API_ENDPOINTS.AUTH.GET_CURRENT_USER)
  },

  refreshToken: async () => {
    return apiClient.post<{ token: string }>(API_ENDPOINTS.AUTH.REFRESH_TOKEN)
  },

  forgotPassword: async (email: string) => {
    return apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email })
  },

  resetPassword: async (token: string, password: string) => {
    return apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password })
  },
}

