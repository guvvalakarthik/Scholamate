'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Info, Loader2, CalendarDays } from 'lucide-react'
import { holidayApi, Holiday } from '@/lib/api/holidayApi'
import { useI18nStore } from '@/store/i18nStore'
import { cn } from '@/utils'
// Date formatting helper functions
const formatDate = (dateString: string, formatStr: string = 'MMM dd, yyyy'): string => {
  const date = new Date(dateString)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const month = months[date.getMonth()]
  const day = date.getDate().toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${month} ${day}, ${year}`
}

const parseDate = (dateString: string): Date => {
  return new Date(dateString)
}

interface HolidayListProps {
  schoolId?: number
}

export function HolidayList({ schoolId }: HolidayListProps) {
  const { t } = useI18nStore()
  const [holidays, setHolidays] = useState<Holiday[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchHolidays()
  }, [])

  const fetchHolidays = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await holidayApi.getAllHolidays()
      if (response.success && response.data) {
        const data = response.data.data || response.data
        setHolidays(Array.isArray(data) ? data : [])
      } else {
        setError(response.error?.message || 'Failed to fetch holidays')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getHolidayStatus = (startDate: string, endDate: string) => {
    const now = new Date()
    const start = parseDate(startDate)
    const end = parseDate(endDate)
    
    if (now < start) {
      return { status: 'upcoming', color: 'bg-blue-100 text-blue-800 border-blue-200' }
    } else if (now > end) {
      return { status: 'past', color: 'bg-gray-100 text-gray-600 border-gray-200' }
    } else {
      return { status: 'current', color: 'bg-green-100 text-green-800 border-green-200' }
    }
  }

  const getDaysUntil = (startDate: string) => {
    const now = new Date()
    const start = parseDate(startDate)
    const diffTime = start.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4">
        <p className="text-red-800">{error}</p>
      </div>
    )
  }

  if (holidays.length === 0) {
    return (
      <div className="text-center py-12">
        <CalendarDays className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">No holidays found</p>
      </div>
    )
  }

  // Sort holidays: current first, then upcoming, then past
  const sortedHolidays = [...holidays].sort((a, b) => {
    const aStatus = getHolidayStatus(a.startDate, a.endDate).status
    const bStatus = getHolidayStatus(b.startDate, b.endDate).status
    
    const order = { current: 0, upcoming: 1, past: 2 }
    if (order[aStatus as keyof typeof order] !== order[bStatus as keyof typeof order]) {
      return order[aStatus as keyof typeof order] - order[bStatus as keyof typeof order]
    }
    
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">School Holidays</h2>
        <button
          onClick={fetchHolidays}
          className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedHolidays.map((holiday) => {
          const status = getHolidayStatus(holiday.startDate, holiday.endDate)
          const daysUntil = status.status === 'upcoming' ? getDaysUntil(holiday.startDate) : null

          return (
            <motion.div
              key={holiday.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-lg border-2 p-6 transition-all hover:shadow-lg",
                status.color
              )}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{holiday.name}</h3>
                <span className={cn(
                  "px-2 py-1 text-xs font-medium rounded-full",
                  status.color
                )}>
                  {status.status.charAt(0).toUpperCase() + status.status.slice(1)}
                </span>
              </div>

              {daysUntil !== null && (
                <div className="mb-3 text-sm font-medium text-blue-700">
                  {daysUntil === 0 ? 'Starts today' : `${daysUntil} day${daysUntil !== 1 ? 's' : ''} until start`}
                </div>
              )}

              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDate(holiday.startDate)} - {formatDate(holiday.endDate)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>
                    {Math.ceil((parseDate(holiday.endDate).getTime() - parseDate(holiday.startDate).getTime()) / (1000 * 60 * 60 * 24) + 1)} day(s)
                  </span>
                </div>

                {holiday.description && (
                  <div className="flex items-start gap-2 mt-3 pt-3 border-t border-gray-200">
                    <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{holiday.description}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

