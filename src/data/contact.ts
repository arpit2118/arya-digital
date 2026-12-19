import { ClipboardCheck, Compass, MessagesSquare } from 'lucide-react'
import type { ProcessStep } from './home'

/**
 * Netlify Forms name. Must match the static copy of the form in
 * `public/__forms.html`, which is what Netlify detects at deploy time.
 */
export const ENQUIRY_FORM_NAME = 'project-enquiry'

/** Subject line for Netlify's email notification. */
export const ENQUIRY_SUBJECT = 'New project enquiry — ARYA DIGITAL website'

export const serviceOptions = [
  'Website Design & Development',
  'Google Business Profile Optimization',
  'Local SEO',
  'Website Maintenance',
  'Multiple Services',
  'Not Sure Yet',
] as const

export const budgetOptions = [
  'Under ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹50,000',
  'Above ₹50,000',
  'Not Decided Yet',
] as const

/** Prompts shown beside the form to help people write a useful brief. */
export const briefTips = [
  'What your business does and who your customers are',
  'What you want the website or service to achieve',
  'Pages or features you already have in mind',
  'Any websites you like the look of',
  'When you would ideally like to launch',
] as const

export const nextSteps: ProcessStep[] = [
  {
    number: '01',
    icon: ClipboardCheck,
    title: 'We Receive Your Enquiry',
    description: "We review your requirements and understand what you're looking to achieve.",
  },
  {
    number: '02',
    icon: MessagesSquare,
    title: 'We Discuss Your Goals',
    description: 'We connect with you to understand your business, expectations, and project scope.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'We Plan the Right Solution',
    description: 'We outline a suitable approach for your project and discuss the next steps.',
  },
]
