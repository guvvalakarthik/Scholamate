'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  School,
  MapPin,
  Phone,
  Mail,
  Globe,
  User,
  Calendar,
  Building,
  Award,
  Languages,
  Users,
  Eye,
  EyeOff,
  Save,
  X,
  Lock,
} from 'lucide-react'
import { schoolApi, SchoolProfile } from '@/lib/api/schoolApi'
import { useI18nStore } from '@/store/i18nStore'
import { useToastContext } from '@/components/Providers/ToastProvider'
import { cn } from '@/utils'

interface SchoolProfileFormProps {
  school: SchoolProfile
  onSuccess?: () => void
  onCancel?: () => void
}

interface UpdateSchoolData {
  schoolName?: string
  address?: string
  city?: string
  state?: string
  country?: string
  pincode?: string
  phone?: string
  email?: string
  website?: string
  principalName?: string
  establishedYear?: number
  aadharNumber?: string
  panNumber?: string
  gstNumber?: string
  registrationNumber?: string
  udiseCode?: string
  affiliationNumber?: string
  schoolType?: string
  boardAffiliation?: string
  mediumOfInstruction?: string
  coEducation?: boolean
  totalStudentsCapacity?: number
  totalTeachersCapacity?: number
  facilities?: string[]
  accreditationStatus?: string
  accreditationBody?: string
  accreditationGrade?: string
  accreditationValidUntil?: string
  contactPersonName?: string
  contactPersonDesignation?: string
  contactPersonPhone?: string
  contactPersonEmail?: string
  annualFeeStructure?: string
  scholarshipAvailable?: boolean
  scholarshipDetails?: string
}

export function SchoolProfileForm({ school, onSuccess, onCancel }: SchoolProfileFormProps) {
  const { t } = useI18nStore()
  const { showError, showSuccess } = useToastContext()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<UpdateSchoolData>({
    schoolName: school.schoolName || '',
    address: school.address || '',
    city: school.city || '',
    state: school.state || '',
    country: school.country || '',
    pincode: school.pincode || '',
    phone: school.phone || '',
    email: school.email || '',
    website: school.website || '',
    principalName: school.principalName || '',
    establishedYear: school.establishedYear,
    aadharNumber: school.aadharNumber || '',
    panNumber: school.panNumber || '',
    gstNumber: school.gstNumber || '',
    registrationNumber: school.registrationNumber || '',
    udiseCode: school.udiseCode || '',
    affiliationNumber: school.affiliationNumber || '',
    schoolType: school.schoolType || '',
    boardAffiliation: school.boardAffiliation || '',
    mediumOfInstruction: school.mediumOfInstruction || '',
    coEducation: school.coEducation ?? true,
    totalStudentsCapacity: school.totalStudentsCapacity || 0,
    totalTeachersCapacity: school.totalTeachersCapacity || 0,
    facilities: school.facilities ? school.facilities.split(',') : [],
    accreditationStatus: school.accreditationStatus || '',
    accreditationBody: school.accreditationBody || '',
    accreditationGrade: school.accreditationGrade || '',
    accreditationValidUntil: school.accreditationValidUntil || '',
    contactPersonName: school.contactPersonName || '',
    contactPersonDesignation: school.contactPersonDesignation || '',
    contactPersonPhone: school.contactPersonPhone || '',
    contactPersonEmail: school.contactPersonEmail || '',
    annualFeeStructure: school.annualFeeStructure || '',
    scholarshipAvailable: school.scholarshipAvailable ?? false,
    scholarshipDetails: school.scholarshipDetails || '',
  })

  // Hide/show state for sensitive fields
  const [hiddenFields, setHiddenFields] = useState<Record<string, boolean>>({
    aadharNumber: true,
    panNumber: true,
    gstNumber: true,
    registrationNumber: true,
    udiseCode: true,
  })

  const [newFacility, setNewFacility] = useState('')

  const toggleFieldVisibility = (field: string) => {
    setHiddenFields((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  const maskSensitiveData = (value: string | null | undefined, showFirst = 4, showLast = 4): string => {
    if (!value) return ''
    if (value.length <= showFirst + showLast) return value
    const first = value.substring(0, showFirst)
    const last = value.substring(value.length - showLast)
    const middle = '*'.repeat(Math.min(value.length - showFirst - showLast, 8))
    return `${first}${middle}${last}`
  }

  const handleInputChange = (field: keyof UpdateSchoolData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFacilityAdd = () => {
    if (newFacility.trim()) {
      setFormData((prev) => ({
        ...prev,
        facilities: [...(prev.facilities || []), newFacility.trim()],
      }))
      setNewFacility('')
    }
  }

  const handleFacilityRemove = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      facilities: prev.facilities?.filter((_, i) => i !== index) || [],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Convert facilities array to string if needed by API
      const updateData: any = {
        ...formData,
        facilities: formData.facilities?.join(',') || '',
      }

      const response = await schoolApi.updateProfile(updateData)

      if (response.success) {
        showSuccess(t('school.updateSuccess') || 'School profile updated successfully')
        onSuccess?.()
      } else {
        showError(response.error?.message || t('school.updateError') || 'Failed to update school profile')
      }
    } catch (error: any) {
      showError(error.message || t('school.updateError') || 'An error occurred while updating')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <School className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.basicInfo')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.schoolName')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.schoolName}
              onChange={(e) => handleInputChange('schoolName', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.principal')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.principalName}
              onChange={(e) => handleInputChange('principalName', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.established')}
            </label>
            <input
              type="number"
              value={formData.establishedYear}
              onChange={(e) => handleInputChange('establishedYear', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              readOnly
              aria-label="Established year (read-only)"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
              <Lock className="w-3 h-3" aria-hidden="true" />
              {t('school.readOnly')}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.type')}
            </label>
            <select
              value={formData.schoolType}
              onChange={(e) => handleInputChange('schoolType', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="Private">Private</option>
              <option value="Public">Public</option>
              <option value="Unaided">Unaided</option>
              <option value="Aided">Aided</option>
            </select>
          </div>
        </div>
      </div>

      {/* Address Information */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.addressInfo')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.address')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.city')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.state')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.state}
              onChange={(e) => handleInputChange('state', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.country')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.country}
              onChange={(e) => handleInputChange('country', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.pincode')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.pincode}
              onChange={(e) => handleInputChange('pincode', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.contactInfo')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.phone')} <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.email')} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.website')}
            </label>
            <input
              type="url"
              value={formData.website || ''}
              onChange={(e) => handleInputChange('website', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Sensitive Information - Hidden by Default */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.sensitiveInfo')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Aadhar Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.aadhar')}
              <button
                type="button"
                onClick={() => toggleFieldVisibility('aadharNumber')}
                className="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                aria-label={hiddenFields.aadharNumber ? 'Show Aadhar number' : 'Hide Aadhar number'}
              >
                {hiddenFields.aadharNumber ? (
                  <EyeOff className="w-4 h-4 inline" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4 inline" aria-hidden="true" />
                )}
              </button>
            </label>
            <div className="relative">
              <input
                type="text"
                value={hiddenFields.aadharNumber ? maskSensitiveData(formData.aadharNumber) : formData.aadharNumber}
                onChange={(e) => handleInputChange('aadharNumber', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={hiddenFields.aadharNumber}
              />
            </div>
          </div>

          {/* PAN Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.pan')}
              <button
                type="button"
                onClick={() => toggleFieldVisibility('panNumber')}
                className="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                aria-label={hiddenFields.panNumber ? 'Show PAN number' : 'Hide PAN number'}
              >
                {hiddenFields.panNumber ? (
                  <EyeOff className="w-4 h-4 inline" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4 inline" aria-hidden="true" />
                )}
              </button>
            </label>
            <div className="relative">
              <input
                type="text"
                value={hiddenFields.panNumber ? maskSensitiveData(formData.panNumber, 2, 1) : formData.panNumber}
                onChange={(e) => handleInputChange('panNumber', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={hiddenFields.panNumber}
              />
            </div>
          </div>

          {/* GST Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.gst')}
              <button
                type="button"
                onClick={() => toggleFieldVisibility('gstNumber')}
                className="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                aria-label={hiddenFields.gstNumber ? 'Show GST number' : 'Hide GST number'}
              >
                {hiddenFields.gstNumber ? (
                  <EyeOff className="w-4 h-4 inline" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4 inline" aria-hidden="true" />
                )}
              </button>
            </label>
            <div className="relative">
              <input
                type="text"
                value={hiddenFields.gstNumber ? maskSensitiveData(formData.gstNumber, 4, 4) : formData.gstNumber}
                onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={hiddenFields.gstNumber}
              />
            </div>
          </div>

          {/* UDISE Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.udise')}
              <button
                type="button"
                onClick={() => toggleFieldVisibility('udiseCode')}
                className="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                aria-label={hiddenFields.udiseCode ? 'Show UDISE code' : 'Hide UDISE code'}
              >
                {hiddenFields.udiseCode ? (
                  <EyeOff className="w-4 h-4 inline" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4 inline" aria-hidden="true" />
                )}
              </button>
            </label>
            <div className="relative">
              <input
                type="text"
                value={hiddenFields.udiseCode ? maskSensitiveData(formData.udiseCode, 3, 3) : formData.udiseCode}
                onChange={(e) => handleInputChange('udiseCode', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={hiddenFields.udiseCode}
              />
            </div>
          </div>

          {/* Registration Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.registration')}
              <button
                type="button"
                onClick={() => toggleFieldVisibility('registrationNumber')}
                className="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                aria-label={hiddenFields.registrationNumber ? 'Show registration number' : 'Hide registration number'}
              >
                {hiddenFields.registrationNumber ? (
                  <EyeOff className="w-4 h-4 inline" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4 inline" aria-hidden="true" />
                )}
              </button>
            </label>
            <div className="relative">
              <input
                type="text"
                value={hiddenFields.registrationNumber ? maskSensitiveData(formData.registrationNumber) : formData.registrationNumber}
                onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={hiddenFields.registrationNumber}
              />
            </div>
          </div>

          {/* Affiliation Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.affiliation')}
            </label>
            <input
              type="text"
              value={formData.affiliationNumber || ''}
              onChange={(e) => handleInputChange('affiliationNumber', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* School Details */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Building className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.details')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.board')}
            </label>
            <select
              value={formData.boardAffiliation}
              onChange={(e) => handleInputChange('boardAffiliation', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="State Board">State Board</option>
              <option value="IB">IB</option>
              <option value="IGCSE">IGCSE</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.medium')}
            </label>
            <select
              value={formData.mediumOfInstruction}
              onChange={(e) => handleInputChange('mediumOfInstruction', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Regional">Regional</option>
              <option value="Bilingual">Bilingual</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.coEducation')}
            </label>
            <select
              value={formData.coEducation ? 'true' : 'false'}
              onChange={(e) => handleInputChange('coEducation', e.target.value === 'true')}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="true">{t('school.yes')}</option>
              <option value="false">{t('school.no')}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.studentCapacity')}
            </label>
            <input
              type="number"
              value={formData.totalStudentsCapacity}
              onChange={(e) => handleInputChange('totalStudentsCapacity', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.teacherCapacity')}
            </label>
            <input
              type="number"
              value={formData.totalTeachersCapacity}
              onChange={(e) => handleInputChange('totalTeachersCapacity', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.facilities')}
        </h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {formData.facilities?.map((facility, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm"
            >
              {facility}
              <button
                type="button"
                onClick={() => handleFacilityRemove(index)}
                className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200"
                aria-label={`Remove ${facility}`}
              >
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newFacility}
            onChange={(e) => setNewFacility(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleFacilityAdd())}
            placeholder={t('school.addFacility') || 'Add facility'}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="button"
            onClick={handleFacilityAdd}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {t('school.add') || 'Add'}
          </button>
        </div>
      </div>

      {/* Contact Person */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.contactPerson')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.contactPersonName')}
            </label>
            <input
              type="text"
              value={formData.contactPersonName || ''}
              onChange={(e) => handleInputChange('contactPersonName', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.contactPersonDesignation')}
            </label>
            <input
              type="text"
              value={formData.contactPersonDesignation || ''}
              onChange={(e) => handleInputChange('contactPersonDesignation', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.contactPersonPhone')}
            </label>
            <input
              type="tel"
              value={formData.contactPersonPhone || ''}
              onChange={(e) => handleInputChange('contactPersonPhone', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.contactPersonEmail')}
            </label>
            <input
              type="email"
              value={formData.contactPersonEmail || ''}
              onChange={(e) => handleInputChange('contactPersonEmail', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Accreditation */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.accreditation')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.status')}
            </label>
            <select
              value={formData.accreditationStatus}
              onChange={(e) => handleInputChange('accreditationStatus', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="Accredited">Accredited</option>
              <option value="Pending">Pending</option>
              <option value="Not Accredited">Not Accredited</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.body')}
            </label>
            <input
              type="text"
              value={formData.accreditationBody || ''}
              onChange={(e) => handleInputChange('accreditationBody', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.grade')}
            </label>
            <input
              type="text"
              value={formData.accreditationGrade || ''}
              onChange={(e) => handleInputChange('accreditationGrade', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.accreditationValidUntil')}
            </label>
            <input
              type="date"
              value={formData.accreditationValidUntil || ''}
              onChange={(e) => handleInputChange('accreditationValidUntil', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Scholarship */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          {t('school.scholarship')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.scholarshipAvailable}
                onChange={(e) => handleInputChange('scholarshipAvailable', e.target.checked)}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('school.scholarshipAvailable')}
              </span>
            </label>
          </div>

          {formData.scholarshipAvailable && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('school.scholarshipDetails')}
              </label>
              <textarea
                value={formData.scholarshipDetails || ''}
                onChange={(e) => handleInputChange('scholarshipDetails', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('school.annualFeeStructure')}
            </label>
            <textarea
              value={formData.annualFeeStructure || ''}
              onChange={(e) => handleInputChange('annualFeeStructure', e.target.value)}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {t('common.cancel') || 'Cancel'}
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className={cn(
            'px-6 py-2 rounded-lg text-white font-medium transition-all',
            'bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'flex items-center gap-2 shadow-lg shadow-primary/20'
          )}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              {t('common.saving') || 'Saving...'}
            </>
          ) : (
            <>
              <Save className="w-4 h-4" aria-hidden="true" />
              {t('common.save') || 'Save Changes'}
            </>
          )}
        </button>
      </div>
    </form>
  )
}

