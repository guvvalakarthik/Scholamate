'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GraduationCap, Mail, Lock, Eye, EyeOff, BookOpen, Award, Users, Wifi, WifiOff } from 'lucide-react'
import { authApi } from '@/lib/api/authApi'
import { useAuthStore } from '@/store/authStore'
import { useToastContext } from '@/components/Providers/ToastProvider'
import { handleApiError } from '@/lib/exception/exception-handler'
import { cn, networkManager } from '@/utils'

export default function LoginPage() {
  const router = useRouter()
  const { setUser, setToken, user, isAuthenticated } = useAuthStore()
  const { showError, showSuccess } = useToastContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const passwordInputRef = useRef<HTMLInputElement>(null)
  const errorAnnouncementRef = useRef<HTMLDivElement>(null)

  // Redirect to intended destination or dashboard if already logged in
  useEffect(() => {
    // Wait a bit to ensure auth state is fully loaded
    const checkAuth = () => {
      if (isAuthenticated && user) {
        // Get intended destination or default to dashboard
        const intendedDestination = typeof window !== 'undefined' 
          ? sessionStorage.getItem('intendedDestination') || '/dashboard'
          : '/dashboard'
        
        // Clear the stored destination
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('intendedDestination')
        }
        
        router.replace(intendedDestination)
      }
    }
    
    // Small delay to ensure zustand persist has hydrated
    const timeoutId = setTimeout(checkAuth, 100)
    return () => clearTimeout(timeoutId)
  }, [isAuthenticated, user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError('')
    setPasswordError('')
    setIsLoading(true)

    // Basic validation
    if (!email) {
      setEmailError('Email is required')
      emailInputRef.current?.focus()
      setIsLoading(false)
      return
    }

    if (!password) {
      setPasswordError('Password is required')
      passwordInputRef.current?.focus()
      setIsLoading(false)
      return
    }

        try {
          const response = await authApi.login({ email, password })

          if (response.success && response.data) {
            // Clear any queued login requests since we succeeded
            const queuedRequests = networkManager.getQueuedRequests()
            const loginQueued = queuedRequests.find(req => req.endpoint.includes('/auth/login'))
            if (loginQueued) {
              networkManager.removeFromQueue(loginQueued.id)
            }

            // API response structure: { status, message, code, data: { token, type, id, ... } }
            const loginResponse = response.data as any
            const loginData = loginResponse.data || loginResponse
            const token = loginData.token
            
            // Map API response to User type
            const user = {
              id: loginData.id,
              email: loginData.email,
              firstName: loginData.firstName,
              lastName: loginData.lastName,
              name: `${loginData.firstName} ${loginData.lastName}`,
              role: loginData.role,
              schoolId: loginData.schoolId,
              type: loginData.type,
            }

            setToken(token)
            setUser(user)
            showSuccess('Login successful!')
            
            // Get intended destination or default to dashboard
            const intendedDestination = typeof window !== 'undefined' 
              ? sessionStorage.getItem('intendedDestination') || '/dashboard'
              : '/dashboard'
            
            // Clear the stored destination
            if (typeof window !== 'undefined') {
              sessionStorage.removeItem('intendedDestination')
            }
            
            router.push(intendedDestination)
      } else {
        const errorInfo = handleApiError(response.error!)
        
        // Handle offline/queued requests
        if (errorInfo.code === 'OFFLINE_QUEUED' || errorInfo.code === 'NETWORK_ERROR_QUEUED') {
          const errorMessage = 'You are offline. Login request will be processed when connection is restored.'
          setPasswordError(errorMessage)
          showError(errorMessage)
          // Store credentials temporarily for offline sync (in memory only, not localStorage)
          if (typeof window !== 'undefined') {
            sessionStorage.setItem('pending_login', JSON.stringify({ email, password }))
          }
        } else {
          const errorMessage = errorInfo.message || 'Login failed. Please check your credentials.'
          setPasswordError(errorMessage)
          showError(errorMessage)
        }
        
        // Announce error to screen readers
        if (errorAnnouncementRef.current) {
          errorAnnouncementRef.current.textContent = errorInfo.message || 'Login failed'
        }
        passwordInputRef.current?.focus()
      }
    } catch (error: any) {
      const errorInfo = handleApiError(error)
      
      // Handle network errors
      if (errorInfo.code === 'NETWORK_ERROR' || errorInfo.code === 'OFFLINE_QUEUED') {
        const errorMessage = 'Network error. Request queued for sync when connection is restored.'
        setPasswordError(errorMessage)
        showError(errorMessage)
        // Store credentials temporarily
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('pending_login', JSON.stringify({ email, password }))
        }
      } else {
        const errorMessage = errorInfo.message || 'An unexpected error occurred. Please try again.'
        setPasswordError(errorMessage)
        showError(errorMessage)
      }
      
      // Announce error to screen readers
      if (errorAnnouncementRef.current) {
        errorAnnouncementRef.current.textContent = errorInfo.message || 'An error occurred'
      }
      passwordInputRef.current?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordToggle = () => {
    setShowPassword(!showPassword)
  }

  // Keyboard navigation for password toggle
  const handlePasswordToggleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handlePasswordToggle()
    }
  }

  // Network status monitoring
  useEffect(() => {
    const unsubscribe = networkManager.onStatusChange((online) => {
      setIsOnline(online)
      if (online) {
        setIsSyncing(true)
        showSuccess('Connection restored. Syncing...')
        // Check if we have queued login requests
        setTimeout(() => {
          setIsSyncing(false)
          const queuedRequests = networkManager.getQueuedRequests()
          if (queuedRequests.length > 0) {
            showSuccess(`${queuedRequests.length} request(s) queued for sync`)
          }
        }, 2000)
      } else {
        showError('No internet connection. Requests will be queued.')
      }
    })

    // Check initial network status
    setIsOnline(networkManager.getNetworkStatus())

        // Listen for offline login success
        const handleOfflineLoginSuccess = (event: CustomEvent) => {
          const loginData = event.detail
          if (loginData?.data?.token && loginData?.data?.data) {
            const apiData = loginData.data.data
            const user = {
              id: apiData.id,
              email: apiData.email,
              firstName: apiData.firstName,
              lastName: apiData.lastName,
              name: `${apiData.firstName} ${apiData.lastName}`,
              role: apiData.role,
              schoolId: apiData.schoolId,
              type: apiData.type,
            }
            setToken(apiData.token)
            setUser(user)
            showSuccess('Login successful! Synced from offline queue.')
            
            // Get intended destination or default to dashboard
            const intendedDestination = typeof window !== 'undefined' 
              ? sessionStorage.getItem('intendedDestination') || '/dashboard'
              : '/dashboard'
            
            // Clear the stored destination
            if (typeof window !== 'undefined') {
              sessionStorage.removeItem('intendedDestination')
            }
            
            router.push(intendedDestination)
          }
        }

    window.addEventListener('offline-login-success', handleOfflineLoginSuccess as EventListener)

    return () => {
      unsubscribe()
      window.removeEventListener('offline-login-success', handleOfflineLoginSuccess as EventListener)
    }
  }, [router, setToken, setUser, showSuccess, showError])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      {/* Skip to main content link for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-lg"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>

      {/* Screen reader announcement for errors */}
      <div
        ref={errorAnnouncementRef}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      />

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 dark:bg-primary-900/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-200/30 dark:bg-secondary-900/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Network Status Indicator */}
      <div 
        className={cn(
          'fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-lg shadow-lg transition-all',
          isOnline 
            ? 'bg-green-500/90 text-white' 
            : 'bg-red-500/90 text-white',
          isSyncing && 'bg-yellow-500/90'
        )}
        role="status"
        aria-live="polite"
        aria-label={isOnline ? 'Online' : 'Offline'}
      >
        {isOnline ? (
          <>
            <Wifi className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-medium">
              {isSyncing ? 'Syncing...' : 'Online'}
            </span>
          </>
        ) : (
          <>
            <WifiOff className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-medium">Offline</span>
          </>
        )}
      </div>

      <main id="main-content" className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Branding */}
        <motion.aside
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col items-center justify-center text-center space-y-8"
          aria-label="Scholmante platform information"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="relative"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/30 transform rotate-3 hover:rotate-6 transition-transform duration-300" aria-hidden="true">
              <GraduationCap className="w-16 h-16 text-white" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 animate-float" aria-hidden="true">
              <Award className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </motion.div>

          <div className="space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent drop-shadow-sm">
              Welcome to Scholmante
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Your modern school management platform
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-8" role="list" aria-label="Platform features">
            {[
              { icon: BookOpen, label: 'Courses', color: 'text-primary-600 dark:text-primary-400' },
              { icon: Users, label: 'Students', color: 'text-secondary-600 dark:text-secondary-400' },
              { icon: Award, label: 'Achievements', color: 'text-primary-600 dark:text-primary-400' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-pointer group"
                role="listitem"
                aria-label={item.label}
              >
                <item.icon className={cn('w-8 h-8 group-hover:scale-110 transition-transform', item.color)} aria-hidden="true" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.aside>

        {/* Right Side - Login Form */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
          aria-labelledby="login-heading"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 sm:p-10 border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-center mb-8 lg:hidden" aria-hidden="true">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30">
                <GraduationCap className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
            </div>

            <div className="text-center mb-8 lg:hidden">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent mb-2 drop-shadow-sm">
                Scholmante
              </h1>
              <p className="text-gray-600 dark:text-gray-300">Welcome back!</p>
            </div>

            <div className="hidden lg:block mb-8">
              <h2 id="login-heading" className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Sign In</h2>
              <p className="text-gray-600 dark:text-gray-400">Enter your credentials to access your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-label="Login form">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label htmlFor="email-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                  <span className="text-red-500 ml-1" aria-label="required">*</span>
                </label>
                <div className="relative">
                  <Mail 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                    aria-hidden="true"
                  />
                  <input
                    id="email-input"
                    ref={emailInputRef}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setEmailError('')
                    }}
                    required
                    aria-required="true"
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? "email-error" : undefined}
                    autoComplete="email"
                    className={cn(
                      'w-full pl-10 pr-4 py-3 rounded-lg border',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                      'bg-white dark:bg-gray-900',
                      emailError ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600',
                      'text-gray-900 dark:text-white',
                      'placeholder-gray-400 dark:placeholder-gray-500',
                      'transition-all'
                    )}
                    placeholder="Enter your email"
                  />
                </div>
                {emailError && (
                  <p id="email-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {emailError}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label htmlFor="password-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                  <span className="text-red-500 ml-1" aria-label="required">*</span>
                </label>
                <div className="relative">
                  <Lock 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                    aria-hidden="true"
                  />
                  <input
                    id="password-input"
                    ref={passwordInputRef}
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setPasswordError('')
                    }}
                    required
                    aria-required="true"
                    aria-invalid={!!passwordError}
                    aria-describedby={passwordError ? "password-error" : undefined}
                    autoComplete="current-password"
                    className={cn(
                      'w-full pl-10 pr-12 py-3 rounded-lg border',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                      'bg-white dark:bg-gray-900',
                      passwordError ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600',
                      'text-gray-900 dark:text-white',
                      'placeholder-gray-400 dark:placeholder-gray-500',
                      'transition-all'
                    )}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={handlePasswordToggle}
                    onKeyDown={handlePasswordToggleKeyDown}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded p-1"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <p id="password-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {passwordError}
                  </p>
                )}
              </motion.div>

              <div className="flex items-center justify-between">
                <label htmlFor="remember-me" className="flex items-center cursor-pointer">
                  <input 
                    id="remember-me"
                    type="checkbox" 
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 focus:ring-2 focus:ring-offset-2" 
                    aria-label="Remember me"
                  />
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                </label>
                <a 
                  href="#" 
                  className="text-sm text-primary-600 dark:text-primary-400 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded px-1"
                  aria-label="Forgot password? Click to reset your password"
                >
                  Forgot password?
                </a>
              </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    aria-busy={isLoading}
                    aria-label={isLoading ? "Signing in, please wait" : "Sign in to your account"}
                    whileHover={{ scale: isLoading ? 1 : 1.02 }}
                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    className={cn(
                      'w-full py-3 px-4 rounded-lg font-semibold text-white',
                      'bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500',
                      'hover:from-primary-600 hover:via-primary-700 hover:to-secondary-600',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      'transition-all duration-200',
                      'shadow-lg hover:shadow-xl shadow-primary/20'
                    )}
                  >
                {isLoading ? (
                  <span className="flex items-center justify-center" aria-hidden="true">
                    <svg 
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span aria-hidden="true">Signing in...</span>
                  </span>
                ) : (
                  'Sign In'
                )}
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                    <a
                      href="#"
                      className="text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded px-1 transition-colors"
                      aria-label="Sign up for a new account"
                    >
                      Sign up
                    </a>
              </p>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  )
}

