'use client'

import { motion } from 'framer-motion'
import { BookOpen, Users, Award, TrendingUp, Calendar, MessageSquare } from 'lucide-react'
import { cn } from '@/utils'

const stats = [
  { icon: BookOpen, label: 'Active Courses', value: '24' },
  { icon: Users, label: 'Total Students', value: '1,234' },
  { icon: Award, label: 'Achievements', value: '89' },
  { icon: TrendingUp, label: 'Growth Rate', value: '+12%' },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${
                  index === 0 ? 'from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800' :
                  index === 1 ? 'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-800' :
                  index === 2 ? 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800' :
                  'from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 border-orange-200 dark:border-orange-800'
                } border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {stat.label}
                    </p>
                    <p className={`text-3xl font-bold bg-clip-text text-transparent ${
                      index === 0 ? 'bg-gradient-to-r from-blue-600 to-indigo-600' :
                      index === 1 ? 'bg-gradient-to-r from-purple-600 to-pink-600' :
                      index === 2 ? 'bg-gradient-to-r from-green-600 to-emerald-600' :
                      'bg-gradient-to-r from-orange-600 to-amber-600'
                    }`}>
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${
                    index === 0 ? 'bg-gradient-to-br from-blue-500 to-indigo-500' :
                    index === 1 ? 'bg-gradient-to-br from-purple-500 to-pink-500' :
                    index === 2 ? 'bg-gradient-to-br from-green-500 to-emerald-500' :
                    'bg-gradient-to-br from-orange-500 to-amber-500'
                  }`}>
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-lg"
          >
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg hover:bg-accent/10 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold shadow-lg shadow-primary/30">
                    {i}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Activity Item {i}</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-xl p-6 shadow-lg"
          >
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {[
                { icon: Calendar, label: 'Schedule Class' },
                { icon: MessageSquare, label: 'Send Message' },
                { icon: BookOpen, label: 'Add Course' },
              ].map((action) => {
                const Icon = action.icon
                return (
                  <button
                    key={action.label}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors text-left"
                  >
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="font-medium">{action.label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

