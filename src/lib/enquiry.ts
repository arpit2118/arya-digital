import { budgetOptions, ENQUIRY_FORM_NAME, ENQUIRY_SUBJECT, serviceOptions } from '../data/contact'

export const enquiryFields = ['name', 'business', 'email', 'phone', 'service', 'budget', 'details'] as const
export type EnquiryField = (typeof enquiryFields)[number]
export type EnquiryValues = Record<EnquiryField, string>
export type EnquiryErrors = Partial<Record<EnquiryField, string>>

export const emptyEnquiry: EnquiryValues = {
  name: '',
  business: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  details: '',
}

export const limits = {
  name: 80,
  business: 120,
  email: 254,
  phone: 20,
  detailsMin: 20,
  detailsMax: 3000,
} as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Accepts Indian numbers (+91 / 91 / 0 prefix optional, 10 digits starting
 * 6–9) and international numbers written with a leading "+" (8–15 digits).
 * Spaces, dashes, dots and brackets are ignored.
 */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim()
  if (!/^\+?[\d\s\-().]+$/.test(value)) return false
  const digits = value.replace(/\D/g, '')
  const indian = /^(?:91|0)?([6-9]\d{9})$/.exec(digits)
  if (indian && (!value.startsWith('+') || digits.startsWith('91'))) return true
  return value.startsWith('+') && !digits.startsWith('91') && digits.length >= 8 && digits.length <= 15
}

export function validateField(field: EnquiryField, raw: string): string | undefined {
  const value = raw.trim()
  switch (field) {
    case 'name':
      if (!value) return 'Please enter your full name.'
      if (value.length < 2) return 'Your name should be at least 2 characters.'
      if (value.length > limits.name) return `Please keep your name under ${limits.name} characters.`
      return
    case 'business':
      if (value.length > limits.business) return `Please keep this under ${limits.business} characters.`
      return
    case 'email':
      if (!value) return 'Please enter your email address.'
      if (value.length > limits.email || !EMAIL_RE.test(value))
        return 'Please enter a valid email address, like name@example.com.'
      return
    case 'phone':
      if (!value) return 'Please enter your phone number.'
      if (!isValidPhone(value)) return 'Please enter a valid phone number, like +91 98765 43210.'
      return
    case 'service':
      if (!value) return 'Please choose the service you need.'
      if (!(serviceOptions as readonly string[]).includes(value)) return 'Please choose a service from the list.'
      return
    case 'budget':
      if (value && !(budgetOptions as readonly string[]).includes(value)) return 'Please choose a budget from the list.'
      return
    case 'details':
      if (!value) return 'Please tell us a little about your project.'
      if (value.length < limits.detailsMin)
        return `Please add a few more details (at least ${limits.detailsMin} characters).`
      if (value.length > limits.detailsMax) return `Please keep this under ${limits.detailsMax} characters.`
      return
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  for (const field of enquiryFields) {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  }
  return errors
}

/**
 * Posts the enquiry to Netlify Forms. Resolves only when Netlify accepts
 * the submission (2xx); throws on any network error, timeout or non-2xx
 * response so the UI never reports a false success.
 */
export async function submitEnquiry(values: EnquiryValues, honeypot: string, timeoutMs = 15000): Promise<void> {
  const body = new URLSearchParams({
    'form-name': ENQUIRY_FORM_NAME,
    subject: ENQUIRY_SUBJECT,
    'bot-field': honeypot,
  })
  for (const field of enquiryFields) body.append(field, values[field].trim())

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' },
      body: body.toString(),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Form submission failed with status ${res.status}`)
  } finally {
    window.clearTimeout(timer)
  }
}
