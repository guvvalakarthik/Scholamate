/**
 * API Client
 * Centralized HTTP client with offline support and auto-sync
 */

import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { API_CONFIG, buildApiUrl } from '@/config/api.config'
import { ApiError, ApiResponse } from '@/types'
import { networkManager } from '@/utils/network.util'

class ApiClient {
  private readonly client: AxiosInstance
  private isOnline: boolean = true

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: API_CONFIG.HEADERS,
    })

    this.setupInterceptors()
    this.setupNetworkListener()
    this.processOfflineQueue()
  }

  private setupNetworkListener(): void {
    if (typeof window !== 'undefined') {
      networkManager.onStatusChange((online) => {
        this.isOnline = online
        if (online) {
          this.processOfflineQueue()
        }
      })
      this.isOnline = networkManager.getNetworkStatus()
    }
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getAuthToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => {
        return Promise.reject(this.handleError(error))
      }
    )

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response
      },
      (error: AxiosError) => {
        return Promise.reject(this.handleError(error))
      }
    )
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('auth_token')
  }

  private handleError(error: unknown): ApiError {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError
      if (axiosError.response) {
        // Server responded with error status
        const { status, data } = axiosError.response
        return {
          message: (data as { message?: string })?.message || 'An error occurred',
          status,
          code: (data as { code?: string })?.code || 'SERVER_ERROR',
          details: data as Record<string, unknown>,
        }
      } else if (axiosError.request) {
        // Request made but no response received - network error
        return {
          message: 'Network error. Please check your connection.',
          code: 'NETWORK_ERROR',
        }
      }
    }
    
    // Unknown error
    return {
      message: error instanceof Error ? error.message : 'An unexpected error occurred',
      code: 'UNKNOWN_ERROR',
    }
  }

  /**
   * Check if error is a network error
   */
  private isNetworkError(error: unknown): boolean {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError
      return !axiosError.response && !!axiosError.request
    }
    return false
  }

  /**
   * Process queued offline requests when network comes back
   */
  private async processOfflineQueue(): Promise<void> {
    if (!this.isOnline) return

    const queuedRequests = networkManager.getQueuedRequests()
    if (queuedRequests.length === 0) return

    for (const queuedRequest of queuedRequests) {
      try {
        // Re-execute the request
        let response: AxiosResponse
        const url = buildApiUrl(queuedRequest.endpoint)

        switch (queuedRequest.method.toUpperCase()) {
          case 'POST':
            response = await this.client.post(url, queuedRequest.body)
            break
          case 'PUT':
            response = await this.client.put(url, queuedRequest.body)
            break
          case 'PATCH':
            response = await this.client.patch(url, queuedRequest.body)
            break
          case 'DELETE':
            response = await this.client.delete(url)
            break
          case 'GET':
          default:
            response = await this.client.get(url)
            break
        }

        // Request succeeded, remove from queue
        networkManager.removeFromQueue(queuedRequest.id)

        // If it was a login request, handle the response
        if (queuedRequest.endpoint.includes('/auth/login') && response.data) {
          // Trigger login success handler
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('offline-login-success', {
              detail: response.data
            }))
          }
          // Clear pending login from sessionStorage
          sessionStorage.removeItem('pending_login')
        }
      } catch (error) {
        // If still failing after retries, keep in queue for next attempt
        if (queuedRequest.retries >= 3) {
          networkManager.removeFromQueue(queuedRequest.id)
        }
      }
    }
  }

  async get<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const url = buildApiUrl(endpoint)
      const response = await this.client.get<T>(url, config)
      return {
        data: response.data,
        success: true,
      }
    } catch (error) {
      return {
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async post<T = unknown>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    // Check if offline
    if (!this.isOnline) {
      // Queue the request for later
      const queueId = networkManager.queueRequest({
        endpoint,
        method: 'POST',
        body: data,
      })

      return {
        error: {
          message: 'You are currently offline. Request will be synced when connection is restored.',
          code: 'OFFLINE_QUEUED',
          details: { queueId },
        },
        success: false,
      }
    }

    try {
      const url = buildApiUrl(endpoint)
      const response = await this.client.post<T>(url, data, config)
      return {
        data: response.data,
        success: true,
      }
    } catch (error) {
      const apiError = this.handleError(error)
      
      // If network error, queue the request
      if (this.isNetworkError(error) || apiError.code === 'NETWORK_ERROR') {
        const queueId = networkManager.queueRequest({
          endpoint,
          method: 'POST',
          body: data,
        })

        return {
          error: {
            ...apiError,
            message: 'Network error. Request queued for sync when connection is restored.',
            code: 'NETWORK_ERROR_QUEUED',
            details: { ...apiError.details, queueId },
          },
          success: false,
        }
      }

      return {
        error: apiError,
        success: false,
      }
    }
  }

  async put<T = unknown>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const url = buildApiUrl(endpoint)
      const response = await this.client.put<T>(url, data, config)
      return {
        data: response.data,
        success: true,
      }
    } catch (error) {
      return {
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async patch<T = unknown>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const url = buildApiUrl(endpoint)
      const response = await this.client.patch<T>(url, data, config)
      return {
        data: response.data,
        success: true,
      }
    } catch (error) {
      return {
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async delete<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const url = buildApiUrl(endpoint)
      const response = await this.client.delete<T>(url, config)
      return {
        data: response.data,
        success: true,
      }
    } catch (error) {
      return {
        error: this.handleError(error),
        success: false,
      }
    }
  }
}

export const apiClient = new ApiClient()

