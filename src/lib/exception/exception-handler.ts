/**
 * Exception Handler
 * Comprehensive error handling with user-friendly messages
 */

import { ApiError } from '@/types'

export class AppException extends Error {
  constructor(
    public readonly message: string,
    public readonly code?: string,
    public readonly status?: number,
    public readonly originalError?: unknown
  ) {
    super(message)
    this.name = 'AppException'
    Object.setPrototypeOf(this, AppException.prototype)
  }
}

export class NetworkException extends AppException {
  constructor(message: string = 'Network error occurred', originalError?: unknown) {
    super(message, 'NETWORK_ERROR', undefined, originalError)
    this.name = 'NetworkException'
  }
}

export class AuthenticationException extends AppException {
  constructor(message: string = 'Authentication failed', originalError?: unknown) {
    super(message, 'AUTH_ERROR', 401, originalError)
    this.name = 'AuthenticationException'
  }
}

export class ValidationException extends AppException {
  constructor(message: string = 'Validation failed', originalError?: unknown) {
    super(message, 'VALIDATION_ERROR', 400, originalError)
    this.name = 'ValidationException'
  }
}

export class NotFoundException extends AppException {
  constructor(message: string = 'Resource not found', originalError?: unknown) {
    super(message, 'NOT_FOUND', 404, originalError)
    this.name = 'NotFoundException'
  }
}

export class ServerException extends AppException {
  constructor(message: string = 'Server error occurred', originalError?: unknown) {
    super(message, 'SERVER_ERROR', 500, originalError)
    this.name = 'ServerException'
  }
}

export interface ErrorInfo {
  message: string
  code: string
  type: 'error' | 'warning' | 'info'
}

/**
 * Handle API errors and convert to user-friendly messages
 * @param error - API error or exception
 * @returns Error information for display
 */
export function handleApiError(error: ApiError | AppException): ErrorInfo {
  if (error instanceof AppException) {
    return {
      message: error.message,
      code: error.code || 'UNKNOWN_ERROR',
      type: getErrorType(error),
    }
  }

  const status = error.status
  const code = error.code || 'UNKNOWN_ERROR'

  if (status === 401) {
    return {
      message: 'Your session has expired. Please login again.',
      code: 'AUTH_ERROR',
      type: 'warning',
    }
  }

  if (status === 403) {
    return {
      message: 'You do not have permission to perform this action.',
      code: 'FORBIDDEN',
      type: 'warning',
    }
  }

  if (status === 404) {
    return {
      message: 'The requested resource was not found.',
      code: 'NOT_FOUND',
      type: 'info',
    }
  }

  if (status === 422 || status === 400) {
    return {
      message: error.message || 'Invalid input. Please check your data.',
      code: 'VALIDATION_ERROR',
      type: 'warning',
    }
  }

  if (status === 500 || status === 503) {
    return {
      message: 'Server is temporarily unavailable. Please try again later.',
      code: 'SERVER_ERROR',
      type: 'error',
    }
  }

  if (code === 'NETWORK_ERROR') {
    return {
      message: 'Network error. Please check your connection.',
      code: 'NETWORK_ERROR',
      type: 'error',
    }
  }

  return {
    message: error.message || 'An unexpected error occurred',
    code,
    type: 'error',
  }
}

function getErrorType(error: AppException): 'error' | 'warning' | 'info' {
  if (error instanceof AuthenticationException || error instanceof ValidationException) {
    return 'warning'
  }
  if (error instanceof NotFoundException) {
    return 'info'
  }
  return 'error'
}

