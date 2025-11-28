/**
 * Internationalization (i18n) Configuration
 * Easy to add new languages without changing files everywhere
 */

export type Language = 'en' | 'hi' | string

export interface LanguageConfig {
  code: Language
  name: string
  nativeName: string
  flag?: string
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
]

// Translation keys - centralized translations
export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.courses': 'Courses',
    'nav.students': 'Students',
    'nav.teachers': 'Teachers',
    'nav.schedule': 'Schedule',
    'nav.assignments': 'Assignments',
    'nav.analytics': 'Analytics',
    'nav.messages': 'Messages',
    'nav.achievements': 'Achievements',
    'nav.settings': 'Settings',
    
    // Common
    'common.search': 'Search',
    'common.notifications': 'Notifications',
    'common.profile': 'Profile',
    'common.logout': 'Logout',
    'common.welcome': 'Welcome',
    'common.loading': 'Loading...',
    
    // Auth
    'auth.login': 'Sign In',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.remember': 'Remember me',
    'auth.forgot': 'Forgot password?',
    'auth.signup': 'Sign up',
    
    // Theme
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
    'theme.select': 'Select Theme',
    'theme.color': 'Select Color',
    'theme.preset': 'Preset Colors',
    'theme.custom': 'Custom Color',
    
    // Language
    'lang.select': 'Select Language',
    'lang.current': 'Current Language',
    
    // Teachers
    'teachers.manage': 'Manage teachers',
    'teachers.total': 'total',
    'teachers.search': 'Search teachers...',
    'teachers.table': 'Teachers list',
    'teachers.employeeId': 'Employee ID',
    'teachers.name': 'Name',
    'teachers.email': 'Email',
    'teachers.phone': 'Phone',
    'teachers.joiningDate': 'Joining Date',
    'teachers.status': 'Status',
    'teachers.active': 'Active',
    'teachers.inactive': 'Inactive',
    'teachers.noTeachers': 'No teachers found',
    'teachers.showing': 'Showing',
    'teachers.of': 'of',
    'teachers.page': 'Page',
    'teachers.previousPage': 'Previous page',
    'teachers.nextPage': 'Next page',
    'teachers.sort.employeeId': 'Sort by Employee ID',
    'teachers.sort.name': 'Sort by Name',
    'teachers.sort.joiningDate': 'Sort by Joining Date',
    
    // Teacher Statistics
    'teachers.stats.total': 'Total Teachers',
    'teachers.stats.active': 'Active Teachers',
    'teachers.stats.inactive': 'Inactive Teachers',
    'teachers.stats.classTeachers': 'Class Teachers',
    'teachers.analytics.specializations': 'Specializations Distribution',
    'teachers.analytics.qualifications': 'Qualifications Distribution',
    'teachers.analytics.gender': 'Gender Distribution',
    'teachers.analytics.types': 'types',
    'teachers.analytics.categories': 'categories',
    'teachers.analytics.noData': 'No data available',
    'teachers.analytics.teachers': 'Teachers',
    
    // School
    'school.notFound': 'School profile not found',
    'school.schoolCode': 'School Code',
    'school.active': 'Active',
    'school.inactive': 'Inactive',
    'school.contactInfo': 'Contact Information',
    'school.details': 'School Details',
    'school.principal': 'Principal',
    'school.established': 'Established Year',
    'school.type': 'School Type',
    'school.board': 'Board Affiliation',
    'school.medium': 'Medium of Instruction',
    'school.coEducation': 'Co-Education',
    'school.yes': 'Yes',
    'school.no': 'No',
    'school.facilities': 'Facilities',
    'school.capacity': 'Capacity',
    'school.studentCapacity': 'Student Capacity',
    'school.teacherCapacity': 'Teacher Capacity',
    'school.contactPerson': 'Contact Person',
    'school.accreditation': 'Accreditation',
    'school.status': 'Status',
    'school.body': 'Accreditation Body',
    'school.grade': 'Grade',
    'school.codes': 'Registration Codes',
    'school.udise': 'UDISE Code',
    'school.affiliation': 'Affiliation Number',
    'school.registration': 'Registration Number',
    'school.stats.students': 'Total Students',
    'school.stats.teachers': 'Total Teachers',
    'school.stats.parents': 'Total Parents',
    'school.stats.classes': 'Total Classes',
    'school.edit': 'Edit',
    'school.editProfile': 'Edit School Profile',
    'school.updateSuccess': 'School profile updated successfully',
    'school.updateError': 'Failed to update school profile',
    'school.basicInfo': 'Basic Information',
    'school.addressInfo': 'Address Information',
    'school.sensitiveInfo': 'Sensitive Information',
    'school.readOnly': 'This field cannot be changed',
    'school.aadhar': 'Aadhar Number',
    'school.pan': 'PAN Number',
    'school.gst': 'GST Number',
    'school.phone': 'Phone',
    'school.pincode': 'Pincode',
    'school.addFacility': 'Add facility',
    'school.add': 'Add',
    'school.contactPersonName': 'Contact Person Name',
    'school.contactPersonDesignation': 'Designation',
    'school.contactPersonPhone': 'Contact Person Phone',
    'school.contactPersonEmail': 'Contact Person Email',
    'school.accreditationValidUntil': 'Accreditation Valid Until',
    'school.scholarship': 'Scholarship',
    'school.scholarshipAvailable': 'Scholarship Available',
    'school.scholarshipDetails': 'Scholarship Details',
    'school.annualFeeStructure': 'Annual Fee Structure',
    'nav.school': 'School Profile',
    
    // Common
    'common.online': 'Online',
    'common.offline': 'Offline',
    
    // Navigation actions
    'Navigate to nav.dashboard': 'Navigate to Dashboard',
    'Navigate to nav.courses': 'Navigate to Courses',
    'Navigate to nav.students': 'Navigate to Students',
    'Navigate to nav.teachers': 'Navigate to Teachers',
    'Navigate to nav.school': 'Navigate to School Profile',
    'Navigate to nav.schedule': 'Navigate to Schedule',
    'Navigate to nav.assignments': 'Navigate to Assignments',
    'Navigate to nav.analytics': 'Navigate to Analytics',
    'Navigate to nav.messages': 'Navigate to Messages',
    'Navigate to nav.achievements': 'Navigate to Achievements',
    'Navigate to nav.settings': 'Navigate to Settings',
  },
  hi: {
    // Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.courses': 'कोर्स',
    'nav.students': 'छात्र',
    'nav.teachers': 'शिक्षक',
    'nav.schedule': 'अनुसूची',
    'nav.assignments': 'असाइनमेंट',
    'nav.analytics': 'विश्लेषण',
    'nav.messages': 'संदेश',
    'nav.achievements': 'उपलब्धियां',
    'nav.settings': 'सेटिंग्स',
    
    // Common
    'common.search': 'खोजें',
    'common.notifications': 'सूचनाएं',
    'common.profile': 'प्रोफ़ाइल',
    'common.logout': 'लॉगआउट',
    'common.welcome': 'स्वागत है',
    'common.loading': 'लोड हो रहा है...',
    
    // Auth
    'auth.login': 'साइन इन करें',
    'auth.email': 'ईमेल पता',
    'auth.password': 'पासवर्ड',
    'auth.remember': 'मुझे याद रखें',
    'auth.forgot': 'पासवर्ड भूल गए?',
    'auth.signup': 'साइन अप करें',
    
    // Theme
    'theme.light': 'हल्का',
    'theme.dark': 'अंधेरा',
    'theme.system': 'सिस्टम',
    'theme.select': 'थीम चुनें',
    'theme.color': 'रंग चुनें',
    'theme.preset': 'पूर्व निर्धारित रंग',
    'theme.custom': 'कस्टम रंग',
    
    // Language
    'lang.select': 'भाषा चुनें',
    'lang.current': 'वर्तमान भाषा',
    
    // Teachers
    'teachers.manage': 'शिक्षकों का प्रबंधन करें',
    'teachers.total': 'कुल',
    'teachers.search': 'शिक्षक खोजें...',
    'teachers.table': 'शिक्षक सूची',
    'teachers.employeeId': 'कर्मचारी आईडी',
    'teachers.name': 'नाम',
    'teachers.email': 'ईमेल',
    'teachers.phone': 'फोन',
    'teachers.joiningDate': 'ज्वाइनिंग तिथि',
    'teachers.status': 'स्थिति',
    'teachers.active': 'सक्रिय',
    'teachers.inactive': 'निष्क्रिय',
    'teachers.noTeachers': 'कोई शिक्षक नहीं मिला',
    'teachers.showing': 'दिखा रहा है',
    'teachers.of': 'का',
    'teachers.page': 'पृष्ठ',
    'teachers.previousPage': 'पिछला पृष्ठ',
    'teachers.nextPage': 'अगला पृष्ठ',
    'teachers.sort.employeeId': 'कर्मचारी आईडी से क्रमबद्ध करें',
    'teachers.sort.name': 'नाम से क्रमबद्ध करें',
    'teachers.sort.joiningDate': 'ज्वाइनिंग तिथि से क्रमबद्ध करें',
    
    // Teacher Statistics
    'teachers.stats.total': 'कुल शिक्षक',
    'teachers.stats.active': 'सक्रिय शिक्षक',
    'teachers.stats.inactive': 'निष्क्रिय शिक्षक',
    'teachers.stats.classTeachers': 'कक्षा शिक्षक',
    'teachers.analytics.specializations': 'विशेषज्ञता वितरण',
    'teachers.analytics.qualifications': 'योग्यता वितरण',
    'teachers.analytics.gender': 'लिंग वितरण',
    'teachers.analytics.types': 'प्रकार',
    'teachers.analytics.categories': 'श्रेणियाँ',
    'teachers.analytics.noData': 'कोई डेटा उपलब्ध नहीं',
    'teachers.analytics.teachers': 'शिक्षक',
    
    // School
    'school.notFound': 'स्कूल प्रोफाइल नहीं मिला',
    'school.schoolCode': 'स्कूल कोड',
    'school.active': 'सक्रिय',
    'school.inactive': 'निष्क्रिय',
    'school.contactInfo': 'संपर्क जानकारी',
    'school.details': 'स्कूल विवरण',
    'school.principal': 'प्रधानाध्यापक',
    'school.established': 'स्थापना वर्ष',
    'school.type': 'स्कूल प्रकार',
    'school.board': 'बोर्ड संबद्धता',
    'school.medium': 'शिक्षा का माध्यम',
    'school.coEducation': 'सह-शिक्षा',
    'school.yes': 'हाँ',
    'school.no': 'नहीं',
    'school.facilities': 'सुविधाएं',
    'school.capacity': 'क्षमता',
    'school.studentCapacity': 'छात्र क्षमता',
    'school.teacherCapacity': 'शिक्षक क्षमता',
    'school.contactPerson': 'संपर्क व्यक्ति',
    'school.accreditation': 'मान्यता',
    'school.status': 'स्थिति',
    'school.body': 'मान्यता निकाय',
    'school.grade': 'ग्रेड',
    'school.codes': 'पंजीकरण कोड',
    'school.udise': 'UDISE कोड',
    'school.affiliation': 'संबद्धता संख्या',
    'school.registration': 'पंजीकरण संख्या',
    'school.stats.students': 'कुल छात्र',
    'school.stats.teachers': 'कुल शिक्षक',
    'school.stats.parents': 'कुल अभिभावक',
    'school.stats.classes': 'कुल कक्षाएं',
    'school.edit': 'संपादित करें',
    'school.editProfile': 'स्कूल प्रोफाइल संपादित करें',
    'school.updateSuccess': 'स्कूल प्रोफाइल सफलतापूर्वक अपडेट किया गया',
    'school.updateError': 'स्कूल प्रोफाइल अपडेट करने में विफल',
    'school.basicInfo': 'मूल जानकारी',
    'school.addressInfo': 'पता जानकारी',
    'school.sensitiveInfo': 'संवेदनशील जानकारी',
    'school.readOnly': 'इस फ़ील्ड को बदला नहीं जा सकता',
    'school.aadhar': 'आधार नंबर',
    'school.pan': 'पैन नंबर',
    'school.gst': 'जीएसटी नंबर',
    'school.phone': 'फोन',
    'school.pincode': 'पिन कोड',
    'school.addFacility': 'सुविधा जोड़ें',
    'school.add': 'जोड़ें',
    'school.contactPersonName': 'संपर्क व्यक्ति का नाम',
    'school.contactPersonDesignation': 'पदनाम',
    'school.contactPersonPhone': 'संपर्क व्यक्ति फोन',
    'school.contactPersonEmail': 'संपर्क व्यक्ति ईमेल',
    'school.accreditationValidUntil': 'मान्यता वैध तक',
    'school.scholarship': 'छात्रवृत्ति',
    'school.scholarshipAvailable': 'छात्रवृत्ति उपलब्ध',
    'school.scholarshipDetails': 'छात्रवृत्ति विवरण',
    'school.annualFeeStructure': 'वार्षिक शुल्क संरचना',
    'nav.school': 'स्कूल प्रोफाइल',
    
    // Common
    'common.online': 'ऑनलाइन',
    'common.offline': 'ऑफलाइन',
    'common.cancel': 'रद्द करें',
    'common.save': 'परिवर्तन सहेजें',
    'common.saving': 'सहेजा जा रहा है...',
    
    // Navigation actions
    'Navigate to nav.dashboard': 'डैशबोर्ड पर जाएं',
    'Navigate to nav.courses': 'कोर्स पर जाएं',
    'Navigate to nav.students': 'छात्रों पर जाएं',
    'Navigate to nav.teachers': 'शिक्षकों पर जाएं',
    'Navigate to nav.school': 'स्कूल प्रोफाइल पर जाएं',
    'Navigate to nav.schedule': 'अनुसूची पर जाएं',
    'Navigate to nav.assignments': 'असाइनमेंट पर जाएं',
    'Navigate to nav.analytics': 'विश्लेषण पर जाएं',
    'Navigate to nav.messages': 'संदेश पर जाएं',
    'Navigate to nav.achievements': 'उपलब्धियों पर जाएं',
    'Navigate to nav.settings': 'सेटिंग्स पर जाएं',
  },
}

/**
 * Get translation for current language
 */
export function t(key: string, language: Language = 'en'): string {
  return translations[language]?.[key] || translations.en[key] || key
}

/**
 * Add new language easily
 * Example:
 * addLanguage({
 *   code: 'fr',
 *   name: 'French',
 *   nativeName: 'Français',
 *   flag: '🇫🇷'
 * }, {
 *   'nav.dashboard': 'Tableau de bord',
 *   // ... more translations
 * })
 */
export function addLanguage(
  config: LanguageConfig,
  translationMap: Record<string, string>
): void {
  // Add to supported languages if not exists
  if (!SUPPORTED_LANGUAGES.find(lang => lang.code === config.code)) {
    SUPPORTED_LANGUAGES.push(config)
  }
  
  // Add translations
  translations[config.code] = translationMap
}

/**
 * Get all translations for a language
 */
export function getTranslations(language: Language): Record<string, string> {
  return translations[language] || translations.en
}

