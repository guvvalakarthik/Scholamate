'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  School,
  MapPin,
  Phone,
  Mail,
  Globe,
  User,
  Calendar,
  Users,
  GraduationCap,
  Award,
  Building,
  CheckCircle,
  XCircle,
  FileText,
  CreditCard,
  Shield,
  BookOpen,
  Languages,
  Users2,
  PhoneCall,
  Mail as MailIcon,
  Building2,
  Hash,
  School as SchoolIcon,
} from 'lucide-react'
import { schoolApi, SchoolProfile } from '@/lib/api/schoolApi'
import { useI18nStore } from '@/store/i18nStore'
import { networkManager } from '@/utils'
import { useToastContext } from '@/components/Providers/ToastProvider'
import { SchoolProfileForm } from '@/components/School/SchoolProfileForm'
import { cn } from '@/utils'
import { Edit } from 'lucide-react'

export default function SchoolPage() {
  const { t } = useI18nStore()
  const { showError } = useToastContext()
  const [school, setSchool] = useState<SchoolProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [isOnline, setIsOnline] = useState(true)
  const [isEditing, setIsEditing] = useState(false)

  // Network status monitoring
  useEffect(() => {
    const unsubscribe = networkManager.onStatusChange((online) => {
      setIsOnline(online)
      if (online) {
        fetchSchoolProfile()
      }
    })
    setIsOnline(networkManager.getNetworkStatus())
    return unsubscribe
  }, [])

  const fetchSchoolProfile = async () => {
    setLoading(true)
    try {
      const response = await schoolApi.getProfile()
      if (response.success && response.data) {
        setSchool(response.data)
      } else {
        showError(response.error?.message || 'Failed to load school profile')
      }
    } catch (error: any) {
      showError(error.message || 'An error occurred while loading school profile')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateSuccess = () => {
    setIsEditing(false)
    fetchSchoolProfile()
  }

  useEffect(() => {
    fetchSchoolProfile()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
          <p className="text-gray-600 dark:text-gray-400">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  if (!school) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="text-center">
          <School className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{t('school.notFound')}</p>
        </div>
      </div>
    )
  }

  // If editing, show form
  if (isEditing) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t('school.editProfile') || 'Edit School Profile'}
            </h1>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {t('common.cancel') || 'Cancel'}
            </button>
          </div>
          <SchoolProfileForm school={school} onSuccess={handleUpdateSuccess} onCancel={() => setIsEditing(false)} />
        </div>
      </div>
    )
  }

  const facilities = school.facilities ? school.facilities.split(',') : []

  return (
    <div className="min-h-screen p-6">
      {/* Network Status */}
      <div className="mb-6 flex justify-end">
        <div
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg',
            isOnline ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20',
            'text-sm font-medium'
          )}
          role="status"
          aria-live="polite"
        >
          <div
            className={cn(
              'w-2 h-2 rounded-full',
              isOnline ? 'bg-green-500' : 'bg-red-500'
            )}
            aria-hidden="true"
          />
          <span>{isOnline ? t('common.online') : t('common.offline')}</span>
        </div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 rounded-xl bg-primary/10 shadow-lg shadow-primary/10">
            <School className="w-8 h-8 text-primary" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
              {school.schoolName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {t('school.schoolCode')}: {school.schoolCode}
            </p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
              'bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 text-white',
              'shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
            )}
            aria-label={t('school.editProfile') || 'Edit school profile'}
          >
            <Edit className="w-4 h-4" aria-hidden="true" />
            <span>{t('school.edit') || 'Edit'}</span>
          </button>
          <div className="ml-auto">
            <span
              className={cn(
                'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                school.active
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
              )}
            >
              {school.active ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                  {t('school.active')}
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                  {t('school.inactive')}
                </>
              )}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('school.stats.students')}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {school.studentCounter}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500">
              <Users className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('school.stats.teachers')}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {school.teacherCounter}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
              <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('school.stats.parents')}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {school.parentCounter}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500">
              <Users2 className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 border border-orange-200 dark:border-orange-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('school.stats.classes')}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                {school.classCounter}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500">
              <Building2 className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Basic Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Contact Information */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.contactInfo')}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{school.address}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {school.city}, {school.state} - {school.pincode}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{school.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${school.phone}`}
                  className="text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {school.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${school.email}`}
                  className="text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {school.email}
                </a>
              </div>
              {school.website && (
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                  <a
                    href={school.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 dark:text-white hover:text-primary transition-colors"
                  >
                    {school.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* School Details */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <SchoolIcon className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.details')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.principal')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.principalName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.established')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.establishedYear}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.type')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.schoolType}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.board')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.boardAffiliation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.medium')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.mediumOfInstruction}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('school.coEducation')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {school.coEducation ? t('school.yes') : t('school.no')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Facilities */}
          {facilities.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.facilities')}
            </h2>
              <div className="flex flex-wrap gap-2">
                {facilities.map((facility, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {facility.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Capacity */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.capacity')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/10">
                <p className="text-sm text-muted-foreground mb-1">{t('school.studentCapacity')}</p>
                <p className="text-2xl font-bold text-primary">
                  {school.totalStudentsCapacity}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary/10">
                <p className="text-sm text-muted-foreground mb-1">{t('school.teacherCapacity')}</p>
                <p className="text-2xl font-bold text-primary">
                  {school.totalTeachersCapacity}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Contact Person */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.contactPerson')}
            </h2>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{school.contactPersonName}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{school.contactPersonDesignation}</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <a
                  href={`tel:${school.contactPersonPhone}`}
                  className="text-sm text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {school.contactPersonPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MailIcon className="w-4 h-4 text-primary" aria-hidden="true" />
                <a
                  href={`mailto:${school.contactPersonEmail}`}
                  className="text-sm text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {school.contactPersonEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Accreditation */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.accreditation')}
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.status')}</p>
                <p className="font-medium text-gray-900 dark:text-white">{school.accreditationStatus}</p>
              </div>
              {school.accreditationBody !== 'None' && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.body')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.accreditationBody}</p>
                </div>
              )}
              {school.accreditationGrade !== 'Not Accredited' && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.grade')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{school.accreditationGrade}</p>
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          {(school.udiseCode || school.affiliationNumber || school.registrationNumber) && (
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('school.codes')}
            </h2>
              <div className="space-y-3">
                {school.udiseCode && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.udise')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{school.udiseCode}</p>
                  </div>
                )}
                {school.affiliationNumber && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.affiliation')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{school.affiliationNumber}</p>
                  </div>
                )}
                {school.registrationNumber && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('school.registration')}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{school.registrationNumber}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

