'use client'

import { MainLayout } from '@/components/Layout/MainLayout'
import { HolidayList } from '@/components/Holidays/HolidayList'
import { OccasionalHolidayList } from '@/components/Holidays/OccasionalHolidayList'
import { useState } from 'react'
import { Calendar, BookOpen } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

export default function HolidaysPage() {
  const [activeTab, setActiveTab] = useState<'holidays' | 'occasional'>('holidays')
  const { user } = useAuthStore()

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Holidays & Breaks</h1>
          <p className="text-gray-600">View school holidays and occasional holiday homework</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('holidays')}
            className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
              activeTab === 'holidays'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Calendar className="h-5 w-5" />
            Regular Holidays
          </button>
          <button
            onClick={() => setActiveTab('occasional')}
            className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
              activeTab === 'occasional'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BookOpen className="h-5 w-5" />
            Occasional Holidays & Homework
          </button>
        </div>

        {/* Content */}
        <div className="mt-6">
          {activeTab === 'holidays' ? (
            <HolidayList />
          ) : (
            <OccasionalHolidayList studentId={user?.id ? Number(user.id) : undefined} />
          )}
        </div>
      </div>
    </MainLayout>
  )
}











