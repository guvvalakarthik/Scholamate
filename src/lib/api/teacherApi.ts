/**
 * Teacher API
 * All teacher-related API calls with pagination and sorting support
 */

import { apiClient } from './apiClient'
import { Teacher, PaginatedResponse } from '@/types'

export interface TeacherListParams {
  page?: number
  size?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  search?: string
}

export const teacherApi = {
  /**
   * Get all teachers with pagination and sorting
   */
  getAll: async (params?: TeacherListParams) => {
    const queryParams = new URLSearchParams()
    
    if (params?.page !== undefined) {
      queryParams.append('page', params.page.toString())
    }
    if (params?.size !== undefined) {
      queryParams.append('size', params.size.toString())
    }
    if (params?.sortBy) {
      queryParams.append('sortBy', params.sortBy)
    }
    if (params?.sortOrder) {
      queryParams.append('sortOrder', params.sortOrder)
    }
    if (params?.search) {
      queryParams.append('search', params.search)
    }

    const queryString = queryParams.toString()
    const endpoint = `/teacher/all${queryString ? `?${queryString}` : ''}`
    
    return apiClient.get<PaginatedResponse<Teacher>>(endpoint)
  },

  /**
   * Get teacher by ID
   */
  getById: async (id: number) => {
    return apiClient.get<Teacher>(`/teacher/${id}`)
  },

  /**
   * Create a new teacher
   */
  create: async (teacher: Omit<Teacher, 'id'>) => {
    return apiClient.post<Teacher>('/teacher', teacher)
  },

  /**
   * Update teacher
   */
  update: async (id: number, teacher: Partial<Teacher>) => {
    return apiClient.put<Teacher>(`/teacher/${id}`, teacher)
  },

  /**
   * Delete teacher
   */
  delete: async (id: number) => {
    return apiClient.delete(`/teacher/${id}`)
  },

  /**
   * Get teacher statistics for a school
   */
  getStatistics: async (schoolId: number) => {
    return apiClient.get<TeacherStatistics>(`/teacher/schools/${schoolId}/teachers/statistics`)
  },

  /**
   * Get teacher specializations statistics
   */
  getSpecializationsStatistics: async (schoolId: number, page: number = 0, size: number = 100) => {
    return apiClient.get<PaginatedResponse<SpecializationStatistic>>(
      `/teacher/schools/${schoolId}/teachers/statistics/specializations?page=${page}&size=${size}`
    )
  },

  /**
   * Get teacher qualifications statistics
   */
  getQualificationsStatistics: async (schoolId: number, page: number = 0, size: number = 100) => {
    return apiClient.get<PaginatedResponse<QualificationStatistic>>(
      `/teacher/schools/${schoolId}/teachers/statistics/qualifications?page=${page}&size=${size}`
    )
  },

  /**
   * Get teacher gender distribution statistics
   */
  getGenderStatistics: async (schoolId: number) => {
    return apiClient.get<PaginatedResponse<GenderStatistic>>(
      `/teacher/schools/${schoolId}/teachers/statistics/gender`
    )
  },
}

export interface TeacherStatistics {
  totalTeachers: number
  activeTeachers: number
  inactiveTeachers: number
  classTeachers: number
  avgExperienceYears?: number
  minExperienceYears?: number
  maxExperienceYears?: number
  specializationCount?: number
  qualificationCount?: number
}

export interface SpecializationStatistic {
  specialization: string
  classTeachersCount: number
  teacherCount: number
  avgExperience: number
}

export interface QualificationStatistic {
  qualification: string
  classTeachersCount: number
  teacherCount: number
  avgExperience: number
}

export interface GenderStatistic {
  gender: string
  classTeachersCount: number
  teacherCount: number
  avgExperience: number
}

