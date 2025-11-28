/**
 * Validation Utility Functions
 * Common validation functions for forms and inputs
 */

/**
 * Validate email address
 * @param email - Email string to validate
 * @returns true if valid email, false otherwise
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 * @param password - Password string to validate
 * @param minLength - Minimum length (default: 8)
 * @returns true if valid password, false otherwise
 */
export function validatePassword(password: string, minLength: number = 8): boolean {
  return password.length >= minLength
}

/**
 * Validate phone number (international format)
 * @param phone - Phone string to validate
 * @returns true if valid phone, false otherwise
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/
  return phoneRegex.test(phone)
}

