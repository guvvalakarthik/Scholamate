/**
 * School API
 * All school-related API calls
 */

import { apiClient } from './apiClient'

export interface SchoolProfile {
  id: number
  schoolName: string
  schoolCode: string
  address: string
  city: string
  state: string
  country: string
  pincode: string
  phone: string
  email: string
  principalName: string
  establishedYear: number
  website: string | null
  active: boolean
  createdAt: string
  updatedAt: string
  studentCounter: number
  teacherCounter: number
  parentCounter: number
  classCounter: number
  aadharNumber: string | null
  aadharHash: string | null
  panNumber: string | null
  panHash: string | null
  gstNumber: string | null
  gstHash: string | null
  registrationNumber: string | null
  registrationHash: string | null
  udiseCode: string | null
  udiseHash: string | null
  affiliationNumber: string | null
  affiliationHash: string | null
  schoolType: string
  boardAffiliation: string
  mediumOfInstruction: string
  coEducation: boolean
  totalStudentsCapacity: number
  totalTeachersCapacity: number
  facilities: string
  accreditationStatus: string
  accreditationBody: string
  accreditationGrade: string
  contactPersonName: string
  contactPersonDesignation: string
  contactPersonPhone: string
  contactPersonEmail: string
  annualFeeStructure: string | null
  scholarshipAvailable: boolean
  scholarshipDetails: string | null
  description: string | null
  logoUrl: string | null
  effectiveFrom: string | null
  effectiveTo: string | null
  accreditationValidUntil: string | null
}

export const schoolApi = {
  /**
   * Get school profile
   */
  getProfile: async () => {
    return apiClient.get<SchoolProfile>('/school/profile')
  },

  /**
   * Update school profile
   * Note: Password fields and admin fields are excluded from updates
   */
  updateProfile: async (data: Partial<SchoolProfile>) => {
    // Remove password and admin fields from update data
    const { adminPassword, adminFirstName, adminLastName, adminEmail, adminPhone, ...updateData } = data as any
    
    // Also exclude read-only fields that shouldn't be changed
    const { studentCounter, teacherCounter, parentCounter, classCounter, schoolCode, createdAt, updatedAt, ...finalData } = updateData
    
    return apiClient.put<SchoolProfile>('/school/profile', finalData)
  },
}

