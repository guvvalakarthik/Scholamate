export type Theme = 'light' | 'dark' | 'system'
export type NavbarTheme = 'light' | 'dark' | 'system' | 'auto'
export type ColorPreset = 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'pink' | 'indigo' | 'teal' | 'custom'

export interface User {
  id: number | string
  email: string
  firstName: string
  lastName: string
  name?: string // Computed from firstName + lastName
  avatar?: string
  role?: string
  schoolId?: number
  type?: string // Token type (e.g., "Bearer")
}

export interface Teacher {
  id: number
  employeeId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  gender: 'Male' | 'Female' | 'Other'
  dateOfBirth: string
  joiningDate: string
  totalExperienceYears: number
  qualification: string
  specialization: string
  profileImageUrl?: string | null
  active: boolean
  assignedClassName?: string | null
  classTeacherSince?: string | null
  isClassTeacher?: boolean | null
}

export interface ApiError {
  message: string
  status?: number
  code?: string
  details?: Record<string, unknown>
}

export interface PaginatedResponse<T> {
  data: T[]
  currentPage: number
  totalPages: number
  count: number
  total?: number
  page?: number
  limit?: number
  success?: boolean
  message?: string
  schoolId?: number
}

export interface ApiResponse<T = any> {
  data?: T
  error?: ApiError
  success: boolean
}

// Holiday Types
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

