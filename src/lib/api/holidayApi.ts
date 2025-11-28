/**
 * Holiday API
 * All holiday-related API calls (normal holidays and occasional holidays)
 */

import { apiClient } from './apiClient'

// ==================== TYPES ====================

export interface Holiday {
  id: number
  schoolHolidayId: string
  schoolId: number
  name: string
  startDate: string
  endDate: string
  description: string | null
  createdAt: string
  updatedAt: string | null
  active: boolean
}

export interface HolidayRequest {
  name: string
  startDate: string
  endDate: string
  description?: string
}

export interface OccasionalHoliday {
  id: number
  schoolHolidayId: string
  schoolId: number
  name: string
  startDate: string
  endDate: string
  description: string | null
  holidayType: string | null
  homeworks: HolidayHomework[]
  createdAt: string
  updatedAt: string | null
  active: boolean
}

export interface OccasionalHolidayRequest {
  name: string
  startDate: string
  endDate: string
  description?: string
  holidayType?: string
}

export interface HolidayHomework {
  id: number
  occasionalHolidayId: number
  schoolId: number
  subjectId: number
  subjectName?: string
  teacherId: number
  teacherName?: string
  taskTitle: string
  taskDescription: string | null
  fileUrl: string | null
  completions: HolidayHomeworkCompletion[]
  createdAt: string
  updatedAt: string | null
  active: boolean
}

export interface HolidayHomeworkRequest {
  occasionalHolidayId: number
  subjectId: number
  taskTitle: string
  taskDescription?: string
  fileUrl?: string
}

export interface HolidayHomeworkCompletion {
  id: number
  holidayHomeworkId: number
  occasionalHolidayId?: number
  studentId: number
  studentName?: string
  schoolId: number
  completionStatus: 'NOT_COMPLETED' | 'PARTIAL_COMPLETE' | 'FULL_COMPLETE'
  remarks: string | null
  submittedAt: string | null
  createdAt: string
  updatedAt: string | null
}

export interface HolidayHomeworkCompletionRequest {
  holidayHomeworkId: number
  completionStatus: 'NOT_COMPLETED' | 'PARTIAL_COMPLETE' | 'FULL_COMPLETE'
  remarks?: string
}

export interface ApiSuccessResponse<T> {
  status: number
  message: string
  code: string
  data: T
  timestamp: string
  path: string
  method: string
}

// ==================== API FUNCTIONS ====================

export const holidayApi = {
  // ==================== NORMAL HOLIDAYS ====================
  
  /**
   * Get all holidays for the current school
   */
  getAllHolidays: async () => {
    return apiClient.get<ApiSuccessResponse<Holiday[]>>('/v1/holidays/school')
  },

  /**
   * Get holiday by ID
   */
  getHolidayById: async (id: number) => {
    return apiClient.get<ApiSuccessResponse<Holiday>>(`/v1/holidays/${id}`)
  },

  /**
   * Create a new holiday
   */
  createHoliday: async (data: HolidayRequest) => {
    return apiClient.post<ApiSuccessResponse<Holiday>>('/v1/holidays', data)
  },

  /**
   * Update a holiday
   */
  updateHoliday: async (id: number, data: HolidayRequest) => {
    return apiClient.put<ApiSuccessResponse<Holiday>>(`/v1/holidays/${id}`, data)
  },

  /**
   * Delete a holiday
   */
  deleteHoliday: async (id: number) => {
    return apiClient.delete<ApiSuccessResponse<null>>(`/v1/holidays/${id}`)
  },

  // ==================== OCCASIONAL HOLIDAYS ====================

  /**
   * Get all occasional holidays for the current school
   */
  getAllOccasionalHolidays: async () => {
    return apiClient.get<ApiSuccessResponse<OccasionalHoliday[]>>('/v1/occasional-holidays/school')
  },

  /**
   * Get occasional holiday by ID
   */
  getOccasionalHolidayById: async (id: number) => {
    return apiClient.get<ApiSuccessResponse<OccasionalHoliday>>(`/v1/occasional-holidays/${id}`)
  },

  /**
   * Create a new occasional holiday
   */
  createOccasionalHoliday: async (data: OccasionalHolidayRequest) => {
    return apiClient.post<ApiSuccessResponse<OccasionalHoliday>>('/v1/occasional-holidays', data)
  },

  /**
   * Update an occasional holiday
   */
  updateOccasionalHoliday: async (id: number, data: OccasionalHolidayRequest) => {
    return apiClient.put<ApiSuccessResponse<OccasionalHoliday>>(`/v1/occasional-holidays/${id}`, data)
  },

  /**
   * Delete an occasional holiday
   */
  deleteOccasionalHoliday: async (id: number) => {
    return apiClient.delete<ApiSuccessResponse<null>>(`/v1/occasional-holidays/${id}`)
  },

  // ==================== HOMEWORK MANAGEMENT ====================

  /**
   * Get all homeworks for an occasional holiday
   */
  getHomeworksByOccasionalHoliday: async (occasionalHolidayId: number) => {
    return apiClient.get<ApiSuccessResponse<HolidayHomework[]>>(`/v1/occasional-holidays/homework/${occasionalHolidayId}`)
  },

  /**
   * Create homework for an occasional holiday (Teachers only)
   */
  createHolidayHomework: async (data: HolidayHomeworkRequest) => {
    return apiClient.post<ApiSuccessResponse<HolidayHomework>>('/v1/occasional-holidays/homework', data)
  },

  /**
   * Update homework (Teachers only)
   */
  updateHolidayHomework: async (id: number, data: HolidayHomeworkRequest) => {
    return apiClient.put<ApiSuccessResponse<HolidayHomework>>(`/v1/occasional-holidays/homework/${id}`, data)
  },

  /**
   * Delete homework (Teachers only)
   */
  deleteHolidayHomework: async (id: number) => {
    return apiClient.delete<ApiSuccessResponse<null>>(`/v1/occasional-holidays/homework/${id}`)
  },

  // ==================== HOMEWORK COMPLETION (STUDENTS) ====================

  /**
   * Mark homework completion status (Students only)
   */
  markHomeworkCompletion: async (data: HolidayHomeworkCompletionRequest) => {
    return apiClient.post<ApiSuccessResponse<HolidayHomeworkCompletion>>('/v1/occasional-holidays/homework/completion', data)
  },

  /**
   * Get student's homework completions
   */
  getStudentHomeworkCompletions: async (studentId: number) => {
    return apiClient.get<ApiSuccessResponse<HolidayHomeworkCompletion[]>>(`/v1/occasional-holidays/homework/completion/student/${studentId}`)
  },

  /**
   * Get student's homework completions by status
   */
  getStudentHomeworkCompletionsByStatus: async (studentId: number, status: 'NOT_COMPLETED' | 'PARTIAL_COMPLETE' | 'FULL_COMPLETE') => {
    return apiClient.get<ApiSuccessResponse<HolidayHomeworkCompletion[]>>(`/v1/occasional-holidays/homework/completion/student/${studentId}/status/${status}`)
  },

  /**
   * Get student's homework completions by occasional holiday
   */
  getHomeworkCompletionsByOccasionalHoliday: async (studentId: number, occasionalHolidayId: number) => {
    return apiClient.get<ApiSuccessResponse<HolidayHomeworkCompletion[]>>(`/v1/occasional-holidays/homework/completion/student/${studentId}/holiday/${occasionalHolidayId}`)
  },
}











