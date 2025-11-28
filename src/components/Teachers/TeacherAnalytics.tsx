'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { 
  GraduationCap, 
  Award, 
  Users, 
  Loader2 
} from 'lucide-react'
import { teacherApi, SpecializationStatistic, QualificationStatistic, GenderStatistic } from '@/lib/api/teacherApi'
import { useI18nStore } from '@/store/i18nStore'
import { cn } from '@/utils'

interface TeacherAnalyticsProps {
  schoolId: number
}

// Flat, vibrant color palette matching the design
const COLORS = [
  '#ec4899', // pink
  '#06b6d4', // teal/cyan
  '#8b5cf6', // purple
  '#3b82f6', // blue
  '#f97316', // orange
  '#10b981', // emerald/green
  '#f59e0b', // amber
  '#ef4444', // red
]

export function TeacherAnalytics({ schoolId }: TeacherAnalyticsProps) {
  const { t } = useI18nStore()
  const [specializations, setSpecializations] = useState<SpecializationStatistic[]>([])
  const [qualifications, setQualifications] = useState<QualificationStatistic[]>([])
  const [genderStats, setGenderStats] = useState<GenderStatistic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [schoolId]) // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      // Fetch all three statistics in parallel
      const [specsRes, qualsRes, genderRes] = await Promise.all([
        teacherApi.getSpecializationsStatistics(schoolId, 0, 100),
        teacherApi.getQualificationsStatistics(schoolId, 0, 100),
        teacherApi.getGenderStatistics(schoolId),
      ])

      if (specsRes.success && specsRes.data) {
        const apiResponse = specsRes.data as any
        setSpecializations(apiResponse.content || [])
      }

      if (qualsRes.success && qualsRes.data) {
        const apiResponse = qualsRes.data as any
        setQualifications(apiResponse.content || [])
      }

      if (genderRes.success && genderRes.data) {
        const apiResponse = genderRes.data as any
        setGenderStats(apiResponse.content || [])
      }
    } catch (error) {
      console.error('Failed to load analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  // Transform data for charts with totals
  const specializationsData = specializations.map((item) => {
    const total = specializations.reduce((sum, i) => sum + i.teacherCount, 0)
    return {
      name: item.specialization || 'Unknown',
      value: item.teacherCount,
      total,
      fullLabel: `${item.specialization} (${item.teacherCount})`,
    }
  })

  const qualificationsData = qualifications.map((item) => {
    const total = qualifications.reduce((sum, i) => sum + i.teacherCount, 0)
    return {
      name: item.qualification || 'Unknown',
      value: item.teacherCount,
      total,
      fullLabel: `${item.qualification} (${item.teacherCount})`,
    }
  })

  const genderData = genderStats
    .filter((item) => item.gender && item.gender !== 'string' && item.teacherCount > 0)
    .map((item) => {
      const total = genderStats
        .filter(i => i.gender && i.gender !== 'string' && i.teacherCount > 0)
        .reduce((sum, i) => sum + i.teacherCount, 0)
      return {
        name: item.gender,
        value: item.teacherCount,
        total,
        fullLabel: `${item.gender} (${item.teacherCount})`,
      }
    })

  // Custom label function - show name and percentage directly on the ring (flat design)
  const renderLabel = (props: any) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, percent, name, value } = props
    if (value === 0 || percent === 0 || percent < 0.1) return '' // Don't show label for very small slices
    
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    
    // Truncate long names to fit nicely
    const displayName = name.length > 18 ? name.substring(0, 15) + '...' : name
    const percentage = `${(percent * 100).toFixed(0)}%`
    
    return (
      <g>
        {/* Name label - bold white text */}
        <text
          x={x}
          y={y - 8}
          fill="white"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fontWeight="bold"
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
        >
          {displayName}
        </text>
        {/* Percentage label - bold white text */}
        <text
          x={x}
          y={y + 8}
          fill="white"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={14}
          fontWeight="bold"
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
        >
          {percentage}
        </text>
      </g>
    )
  }

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      // Calculate total from all payload entries
      const total = payload.reduce((sum: number, entry: any) => sum + (entry.payload?.total || entry.value || 0), 0)
      const percent = total > 0 ? ((data.value / total) * 100).toFixed(1) : '0'
      
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            <p className="font-semibold text-gray-900 dark:text-white text-base">
              {data.name}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <span className="font-medium">{t('teachers.analytics.teachers')}:</span> {data.value}
            </p>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
              {percent}%
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  // Custom legend with better formatting
  const renderLegend = (props: any) => {
    const { payload } = props
    const total = payload.reduce((sum: number, entry: any) => sum + entry.payload.value, 0)
    
    return (
      <div className="flex flex-col gap-2 mt-6 px-2">
        {payload.map((entry: any, index: number) => {
          const percent = total > 0 ? ((entry.payload.value / total) * 100).toFixed(0) : '0'
          return (
            <div 
              key={`legend-${index}`} 
              className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                  {entry.value}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({entry.payload.value})
                </span>
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400 min-w-[3rem] text-right">
                  {percent}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg"
          >
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="mt-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
          Analytics Overview
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Distribution of teachers by specializations, qualifications, and gender
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Specializations Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-900 dark:to-blue-950/20 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('teachers.analytics.specializations')}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {specializations.length} {t('teachers.analytics.types')}
              </p>
            </div>
          </div>
          {specializationsData.length > 0 ? (
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={specializationsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={1}
                    dataKey="value"
                    label={renderLabel}
                    stroke="white"
                    strokeWidth={2}
                    animationBegin={0}
                    animationDuration={600}
                    animationEasing="ease-out"
                  >
                    {specializationsData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="white"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">
              <p>{t('teachers.analytics.noData')}</p>
            </div>
          )}
        </motion.div>

        {/* Qualifications Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-950/20 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/30">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('teachers.analytics.qualifications')}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {qualifications.length} {t('teachers.analytics.types')}
              </p>
            </div>
          </div>
          {qualificationsData.length > 0 ? (
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={qualificationsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={1}
                    dataKey="value"
                    label={renderLabel}
                    stroke="white"
                    strokeWidth={2}
                    animationBegin={100}
                    animationDuration={600}
                    animationEasing="ease-out"
                  >
                    {qualificationsData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="white"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">
              <p>{t('teachers.analytics.noData')}</p>
            </div>
          )}
        </motion.div>

        {/* Gender Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-white to-green-50/50 dark:from-gray-900 dark:to-green-950/20 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/30">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('teachers.analytics.gender')}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {genderData.length} {t('teachers.analytics.categories')}
              </p>
            </div>
          </div>
          {genderData.length > 0 ? (
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={1}
                    dataKey="value"
                    label={renderLabel}
                    stroke="white"
                    strokeWidth={2}
                    animationBegin={200}
                    animationDuration={600}
                    animationEasing="ease-out"
                  >
                    {genderData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="white"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">
              <p>{t('teachers.analytics.noData')}</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

