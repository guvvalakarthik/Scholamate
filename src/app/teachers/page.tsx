'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  User,
  Filter
} from 'lucide-react'
import { teacherApi, TeacherListParams, TeacherStatistics } from '@/lib/api/teacherApi'
import { Teacher, PaginatedResponse } from '@/types'
import { useI18nStore } from '@/store/i18nStore'
import { useAuthStore } from '@/store/authStore'
import { networkManager } from '@/utils'
import { useToastContext } from '@/components/Providers/ToastProvider'
import { cn } from '@/utils'
import { TeacherAnalytics } from '@/components/Teachers/TeacherAnalytics'

export default function TeachersPage() {
  const { t } = useI18nStore()
  const { user } = useAuthStore()
  const { showError, showSuccess } = useToastContext()
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)
  const [statistics, setStatistics] = useState<TeacherStatistics | null>(null)
  const [isOnline, setIsOnline] = useState(true)
  const [pagination, setPagination] = useState({
    currentPage: 0,
    totalPages: 1,
    count: 0,
  })
  const [params, setParams] = useState<TeacherListParams>({
    page: 0,
    size: 10,
    sortBy: 'firstName',
    sortOrder: 'asc',
  })
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Network status monitoring
  useEffect(() => {
    const unsubscribe = networkManager.onStatusChange((online) => {
      setIsOnline(online)
      if (online) {
        // Reload data when connection is restored
        fetchTeachers()
      }
    })
    setIsOnline(networkManager.getNetworkStatus())
    return unsubscribe
  }, [])

  const fetchTeachers = async () => {
    setLoading(true)
    try {
      const searchParams = searchQuery ? { ...params, search: searchQuery } : params
      const response = await teacherApi.getAll(searchParams)

      if (response.success && response.data) {
        // API response structure: { data: [...], currentPage, totalPages, count, ... }
        const apiResponse = response.data as any
        
        // The API returns: { data: [...], currentPage, totalPages, count, success, message, schoolId }
        setTeachers(apiResponse.data || [])
        setPagination({
          currentPage: apiResponse.currentPage || 0,
          totalPages: apiResponse.totalPages || 1,
          count: apiResponse.count || 0,
        })
      } else {
        showError(response.error?.message || 'Failed to load teachers')
        setTeachers([])
      }
    } catch (error: any) {
      showError(error.message || 'An error occurred while loading teachers')
      setTeachers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeachers()
  }, [params])

  useEffect(() => {
    fetchStatistics()
  }, [user?.schoolId])

  const fetchStatistics = async () => {
    if (!user?.schoolId) {
      setStatsLoading(false)
      return
    }

    setStatsLoading(true)
    try {
      const response = await teacherApi.getStatistics(user.schoolId)
      if (response.success && response.data) {
        setStatistics(response.data as TeacherStatistics)
      }
    } catch (error: any) {
      console.error('Failed to load statistics:', error)
      // Don't show error toast for stats, it's optional
    } finally {
      setStatsLoading(false)
    }
  }

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < pagination.totalPages) {
      setParams({ ...params, page: newPage })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSort = (field: string) => {
    const newSortOrder = 
      params.sortBy === field && params.sortOrder === 'asc' ? 'desc' : 'asc'
    setParams({
      ...params,
      sortBy: field,
      sortOrder: newSortOrder,
      page: 0, // Reset to first page
    })
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setParams({ ...params, page: 0, search: query || undefined })
  }

  const getSortIcon = (field: string) => {
    if (params.sortBy !== field) {
      return <ArrowUpDown className="w-4 h-4" aria-hidden="true" />
    }
    return params.sortOrder === 'asc' 
      ? <ArrowUp className="w-4 h-4" aria-hidden="true" />
      : <ArrowDown className="w-4 h-4" aria-hidden="true" />
  }

  return (
    <div className="min-h-screen p-6">
      {/* Statistics Cards */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Teachers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {t('teachers.stats.total')}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {statistics.totalTeachers}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500">
                <Users className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Active Teachers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {t('teachers.stats.active')}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {statistics.activeTeachers}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500">
                <User className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Inactive Teachers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30 border border-red-200 dark:border-red-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {t('teachers.stats.inactive')}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  {statistics.inactiveTeachers}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-br from-red-500 to-rose-500">
                <User className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Class Teachers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {t('teachers.stats.classTeachers')}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {statistics.classTeachers}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
                <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10 shadow-lg shadow-primary/10">
                <GraduationCap className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
            <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
                  {t('nav.teachers')}
                </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {t('teachers.manage')} ({pagination.count} {t('teachers.total')})
              </p>
            </div>
          </div>

          {/* Network Status */}
          <div
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-lg',
              isOnline ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20',
              'text-sm font-medium'
            )}
            role="status"
            aria-live="polite"
          >
            <div
              className={cn(
                'w-2 h-2 rounded-full',
                isOnline ? 'bg-green-500' : 'bg-red-500'
              )}
              aria-hidden="true"
            />
            <span>{isOnline ? t('common.online') : t('common.offline')}</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder={t('teachers.search')}
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className={cn(
                    'w-full pl-10 pr-4 py-2 rounded-lg border transition-all',
                    'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
                    'hover:border-primary hover:shadow-sm',
                    'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700'
                  )}
                  aria-label={t('teachers.search')}
                />
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          <span className="sr-only">{t('common.loading')}</span>
        </div>
      )}

      {/* Teachers Table */}
      {!loading && (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label={t('teachers.table')}>
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('employeeId')}
                      className="flex items-center gap-2 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded px-1 transition-colors"
                      aria-label={t('teachers.sort.employeeId')}
                    >
                      {t('teachers.employeeId')}
                      {getSortIcon('employeeId')}
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('firstName')}
                      className="flex items-center gap-2 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded px-1 transition-colors"
                      aria-label={t('teachers.sort.name')}
                    >
                      {t('teachers.name')}
                      {getSortIcon('firstName')}
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('teachers.email')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('teachers.phone')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      <button
                        onClick={() => handleSort('joiningDate')}
                        className="flex items-center gap-2 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded px-1 transition-colors"
                        aria-label={t('teachers.sort.joiningDate')}
                      >
                        {t('teachers.joiningDate')}
                        {getSortIcon('joiningDate')}
                      </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('teachers.status')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                {teachers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <User className="w-12 h-12 mx-auto text-gray-400 mb-4" aria-hidden="true" />
                      <p className="text-gray-500 dark:text-gray-400">{t('teachers.noTeachers')}</p>
                    </td>
                  </tr>
                ) : (
                  teachers.map((teacher, index) => (
                    <motion.tr
                      key={teacher.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-primary">
                          {teacher.employeeId}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shadow-md shadow-primary/10">
                            <User className="w-5 h-5 text-primary" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {teacher.firstName} {teacher.lastName}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {teacher.specialization}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                          {teacher.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                          {teacher.phone}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
                          {new Date(teacher.joiningDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                      className={cn(
                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shadow-sm',
                        teacher.active
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white dark:from-green-600 dark:to-emerald-600'
                          : 'bg-gradient-to-r from-red-500 to-rose-500 text-white dark:from-red-600 dark:to-rose-600'
                      )}
                        >
                          {teacher.active ? t('teachers.active') : t('teachers.inactive')}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                {t('teachers.showing')} {pagination.currentPage * (params.size || 10) + 1} -{' '}
                {Math.min((pagination.currentPage + 1) * (params.size || 10), pagination.count)}{' '}
                {t('teachers.of')} {pagination.count}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 0}
                  className={cn(
                    'p-2 rounded-lg border transition-colors',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    pagination.currentPage === 0
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}
                  aria-label={t('teachers.previousPage')}
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t('teachers.page')} {pagination.currentPage + 1} {t('teachers.of')} {pagination.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage >= pagination.totalPages - 1}
                  className={cn(
                    'p-2 rounded-lg border transition-colors',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    pagination.currentPage >= pagination.totalPages - 1
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}
                  aria-label={t('teachers.nextPage')}
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Analytics Charts - Below the table */}
      {user?.schoolId && (
        <TeacherAnalytics schoolId={user.schoolId} />
      )}
    </div>
  )
}

