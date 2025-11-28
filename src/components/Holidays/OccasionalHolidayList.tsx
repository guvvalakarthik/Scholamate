'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, BookOpen, CheckCircle2, Circle, AlertCircle, Loader2, Download, FileText } from 'lucide-react'
import { holidayApi, OccasionalHoliday, HolidayHomeworkCompletion } from '@/lib/api/holidayApi'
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

interface OccasionalHolidayListProps {
  studentId?: number
}

export function OccasionalHolidayList({ studentId }: OccasionalHolidayListProps) {
  const { t } = useI18nStore()
  const [holidays, setHolidays] = useState<OccasionalHoliday[]>([])
  const [completions, setCompletions] = useState<HolidayHomeworkCompletion[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedHoliday, setExpandedHoliday] = useState<number | null>(null)

  useEffect(() => {
    fetchData()
  }, [studentId])

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [holidaysResponse, completionsResponse] = await Promise.all([
        holidayApi.getAllOccasionalHolidays(),
        studentId ? holidayApi.getStudentHomeworkCompletions(studentId) : Promise.resolve({ success: false, data: null })
      ])

      if (holidaysResponse.success && holidaysResponse.data) {
        const holidaysData = holidaysResponse.data.data || holidaysResponse.data
        setHolidays(Array.isArray(holidaysData) ? holidaysData : [])
      }

      if (completionsResponse.success && completionsResponse.data && studentId) {
        const completionsData = completionsResponse.data.data || completionsResponse.data
        setCompletions(Array.isArray(completionsData) ? completionsData : [])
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

  const getCompletionStatus = (homeworkId: number) => {
    const completion = completions.find(c => c.holidayHomeworkId === homeworkId)
    return completion?.completionStatus || 'NOT_COMPLETED'
  }

  const getCompletionIcon = (status: string) => {
    switch (status) {
      case 'FULL_COMPLETE':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />
      case 'PARTIAL_COMPLETE':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-400" />
    }
  }

  const getCompletionColor = (status: string) => {
    switch (status) {
      case 'FULL_COMPLETE':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'PARTIAL_COMPLETE':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      default:
        return 'bg-gray-50 border-gray-200 text-gray-600'
    }
  }

  const handleMarkCompletion = async (homeworkId: number, status: 'NOT_COMPLETED' | 'PARTIAL_COMPLETE' | 'FULL_COMPLETE') => {
    if (!studentId) return
    
    try {
      const response = await holidayApi.markHomeworkCompletion({
        holidayHomeworkId: homeworkId,
        completionStatus: status,
      })
      
      if (response.success) {
        await fetchData() // Refresh data
      }
    } catch (err) {
      console.error('Failed to mark completion:', err)
    }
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
        <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">No occasional holidays found</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Occasional Holidays & Homework</h2>
        <button
          onClick={fetchData}
          className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="space-y-6">
        {holidays.map((holiday) => {
          const status = getHolidayStatus(holiday.startDate, holiday.endDate)
          const isExpanded = expandedHoliday === holiday.id

          return (
            <motion.div
              key={holiday.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-lg border-2 p-6 transition-all",
                status.color,
                "hover:shadow-lg"
              )}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{holiday.name}</h3>
                    {holiday.holidayType && (
                      <span className="px-2 py-1 text-xs font-medium bg-white/50 rounded-full">
                        {holiday.holidayType}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-700">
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
                  </div>
                </div>

                <button
                  onClick={() => setExpandedHoliday(isExpanded ? null : holiday.id)}
                  className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-white/50 rounded transition-colors"
                >
                  {isExpanded ? 'Hide' : 'View'} Homework
                </button>
              </div>

              {holiday.description && (
                <p className="text-sm text-gray-600 mb-4">{holiday.description}</p>
              )}

              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  {holiday.homeworks && holiday.homeworks.length > 0 ? (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        Homework Tasks
                      </h4>
                      {holiday.homeworks.map((homework) => {
                        const completionStatus = getCompletionStatus(homework.id)
                        const completion = completions.find(c => c.holidayHomeworkId === homework.id)

                        return (
                          <div
                            key={homework.id}
                            className={cn(
                              "rounded-lg border p-4",
                              getCompletionColor(completionStatus)
                            )}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  {getCompletionIcon(completionStatus)}
                                  <h5 className="font-semibold">{homework.taskTitle}</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">
                                  Subject: {homework.subjectName || `Subject ${homework.subjectId}`}
                                </p>
                                {homework.taskDescription && (
                                  <p className="text-sm text-gray-700 mb-2">{homework.taskDescription}</p>
                                )}
                                {homework.fileUrl && (
                                  <a
                                    href={homework.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
                                  >
                                    <Download className="h-4 w-4" />
                                    Download File
                                  </a>
                                )}
                              </div>
                            </div>

                            {studentId && (
                              <div className="mt-3 pt-3 border-t border-gray-200">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium">
                                    Status: {completionStatus.replace('_', ' ')}
                                  </span>
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleMarkCompletion(homework.id, 'PARTIAL_COMPLETE')}
                                      className={cn(
                                        "px-3 py-1 text-xs font-medium rounded transition-colors",
                                        completionStatus === 'PARTIAL_COMPLETE'
                                          ? "bg-yellow-600 text-white"
                                          : "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                                      )}
                                    >
                                      Partial
                                    </button>
                                    <button
                                      onClick={() => handleMarkCompletion(homework.id, 'FULL_COMPLETE')}
                                      className={cn(
                                        "px-3 py-1 text-xs font-medium rounded transition-colors",
                                        completionStatus === 'FULL_COMPLETE'
                                          ? "bg-green-600 text-white"
                                          : "bg-green-100 text-green-800 hover:bg-green-200"
                                      )}
                                    >
                                      Complete
                                    </button>
                                  </div>
                                </div>
                                {completion?.remarks && (
                                  <p className="text-xs text-gray-600 mt-2">Remarks: {completion.remarks}</p>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No homework assigned for this holiday</p>
                  )}
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

