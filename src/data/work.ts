import {
  Building2,
  GraduationCap,
  LayoutTemplate,
  PenTool,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react'
import type { Feature } from './home'
import { routes } from './site'

/**
 * Portfolio data for /our-work and /our-work/:slug.
 *
 * Every project here is a CONCEPT — a demonstration design by ARYA DIGITAL,
 * not client work. To add a real project later, append an entry with
 * `status: 'client'` and (optionally) a `demoUrl`, then register its preview
 * screens in `components/work/screens/index.ts`.
 */

export const workCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'education', label: 'Education' },
  { id: 'fitness', label: 'Fitness' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'real-estate', label: 'Real Estate' },
] as const

export type WorkFilterId = (typeof workCategories)[number]['id']
export type WorkCategoryId = Exclude<WorkFilterId, 'all'>

export type ProjectSlug =
  | 'brightpath-academy'
  | 'ironcore-fitness'
  | 'the-urban-plate'
  | 'aura-skin-beauty'
  | 'medicare-clinic'
  | 'prime-estates'

export interface WorkProject {
  slug: ProjectSlug
  name: string
  category: WorkCategoryId
  industry: string
  type: string
  description: string
  features: string[]
  /** 'concept' projects are always labelled as such in the UI. */
  status: 'concept' | 'client'
  /** Live demo URL. `null` shows "Demo coming soon" instead of a link. */
  demoUrl: string | null
  /** Placeholder domain shown in the browser frame. */
  domain: string
  /** Brand colour used for glows around the preview. */
  accent: string
  /** Background tint behind the preview. */
  stage: string
  palette: { name: string; hex: string }[]
  typography: { heading: string; body: string }
  direction: string
  previewAlt: string
  mobileAlt: string
}

export const projectPath = (slug: string) => `${routes.work}/${slug}`

export const workProjects: WorkProject[] = [
  {
    slug: 'brightpath-academy',
    name: 'BrightPath Academy',
    category: 'education',
    industry: 'Education & Coaching',
    type: 'Coaching Institute Website Concept',
    description:
      'A modern educational website concept designed for coaching institutes to present their courses, introduce faculty, communicate their teaching approach, and generate admission enquiries.',
    features: [
      'Professional homepage',
      'Course listing',
      'Faculty introduction',
      'About the institute',
      'Admission enquiry form',
      'Mobile-responsive design',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'brightpathacademy.demo',
    accent: '#FBBF24',
    stage: 'linear-gradient(150deg,#1b1f4d 0%,#0f1230 60%,#0b0e22 100%)',
    palette: [
      { name: 'Midnight Navy', hex: '#14163A' },
      { name: 'Scholar Amber', hex: '#FBBF24' },
      { name: 'Paper White', hex: '#F8FAFC' },
      { name: 'Slate Ink', hex: '#334155' },
    ],
    typography: { heading: 'Plus Jakarta Sans — Extra Bold', body: 'Inter — Regular' },
    direction:
      'Trust and clarity come first for parents and students. A confident navy paired with a warm amber accent signals ambition, while clean course cards and a structured hierarchy make programmes easy to compare and enquire about.',
    previewAlt:
      'BrightPath Academy concept homepage: a navy hero with an admissions message, course cards for competitive exams and board preparation, a faculty section and an admission enquiry form.',
    mobileAlt: 'BrightPath Academy concept on mobile, showing the hero, course cards and a sticky enquiry button.',
  },
  {
    slug: 'ironcore-fitness',
    name: 'IronCore Fitness',
    category: 'fitness',
    industry: 'Fitness & Wellness',
    type: 'Gym Website Concept',
    description:
      'A bold, modern fitness website concept designed to showcase training programs, membership options, facilities, and gym enquiries.',
    features: [
      'Fitness-focused homepage',
      'Training programs',
      'Membership information',
      'Trainer introduction',
      'Gym gallery',
      'Membership enquiry CTA',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'ironcorefitness.demo',
    accent: '#F97316',
    stage: 'linear-gradient(150deg,#2a140a 0%,#140c08 55%,#0a0a0c 100%)',
    palette: [
      { name: 'Carbon Black', hex: '#0C0C10' },
      { name: 'Ignite Orange', hex: '#F97316' },
      { name: 'Steel Grey', hex: '#27272A' },
      { name: 'Chalk White', hex: '#FAFAFA' },
    ],
    typography: { heading: 'Plus Jakarta Sans — Extra Bold Italic, uppercase', body: 'Inter — Medium' },
    direction:
      'Energy and intensity. A near-black canvas, heavy italic uppercase headlines and a single high-voltage orange make every call-to-action impossible to miss — built to turn motivation into a trial booking.',
    previewAlt:
      'IronCore Fitness concept homepage: a dark athletic hero with bold uppercase headline and orange buttons, training programme cards, membership plans, trainer profiles and a gym gallery.',
    mobileAlt: 'IronCore Fitness concept on mobile, showing a bold hero, a Join Now button and training programmes.',
  },
  {
    slug: 'the-urban-plate',
    name: 'The Urban Plate',
    category: 'restaurant',
    industry: 'Restaurant & Food',
    type: 'Restaurant Website Concept',
    description:
      "A modern restaurant website concept designed to showcase the restaurant's identity, food menu, dining experience, and customer enquiry options.",
    features: [
      'Restaurant homepage',
      'Food menu',
      'About the restaurant',
      'Image gallery',
      'Reservation enquiry section',
      'Contact information',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'theurbanplate.demo',
    accent: '#E7C79A',
    stage: 'linear-gradient(150deg,#16302a 0%,#0e1a17 55%,#0a0f0e 100%)',
    palette: [
      { name: 'Forest Night', hex: '#0F1F1A' },
      { name: 'Warm Cream', hex: '#E7C79A' },
      { name: 'Terracotta', hex: '#C2683F' },
      { name: 'Linen', hex: '#F5EFE6' },
    ],
    typography: { heading: 'Serif display — Italic', body: 'Inter — Regular' },
    direction:
      'Warm, intimate and appetising. Deep forest tones, cream serif typography and terracotta details evoke an evening table, while a tabbed menu and a simple reservation form keep the experience effortless.',
    previewAlt:
      'The Urban Plate concept homepage: an elegant dark green hero with serif typography and a plated dish, the restaurant story, a tabbed food menu, a photo gallery and a table reservation form.',
    mobileAlt: 'The Urban Plate concept on mobile, showing the hero dish, a Reserve a Table button and menu items.',
  },
  {
    slug: 'aura-skin-beauty',
    name: 'Aura Skin & Beauty',
    category: 'beauty',
    industry: 'Beauty & Lifestyle',
    type: 'Salon and Beauty Website Concept',
    description:
      'A stylish website concept designed for beauty businesses to showcase treatments, services, brand identity, and appointment enquiries.',
    features: [
      'Service listings',
      'Treatment information',
      'Image gallery',
      'Appointment enquiry CTA',
      'About section',
      'Contact information',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'auraskinbeauty.demo',
    accent: '#D9B99B',
    stage: 'linear-gradient(150deg,#3a2c24 0%,#211a16 55%,#120f0d 100%)',
    palette: [
      { name: 'Soft Ivory', hex: '#F7F1EB' },
      { name: 'Sand Taupe', hex: '#B98E6E' },
      { name: 'Blush', hex: '#EAD3C6' },
      { name: 'Espresso', hex: '#3B302A' },
    ],
    typography: { heading: 'Serif display — Regular', body: 'Inter — Light' },
    direction:
      'Calm, refined and personal. Soft ivory and taupe tones, arched image frames and generous whitespace create a spa-like sense of calm, letting treatments and the appointment call-to-action breathe.',
    previewAlt:
      'Aura Skin & Beauty concept homepage: a soft ivory hero with serif typography and an arched image, treatment service cards, a treatment details section, an arched gallery and an appointment banner.',
    mobileAlt: 'Aura Skin & Beauty concept on mobile, showing the arched hero image, a Book Appointment button and services.',
  },
  {
    slug: 'medicare-clinic',
    name: 'MediCare Clinic',
    category: 'healthcare',
    industry: 'Healthcare',
    type: 'Clinic Website Concept',
    description:
      'A clean, informative clinic website concept designed to present healthcare services, clinic information, doctor profiles, and appointment enquiries.',
    features: [
      'Clinic introduction',
      'Healthcare services',
      'Doctor information',
      'Clinic timings',
      'Appointment enquiry',
      'Contact and location information',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'medicareclinic.demo',
    accent: '#38BDF8',
    stage: 'linear-gradient(150deg,#0c3350 0%,#0a2238 55%,#08172a 100%)',
    palette: [
      { name: 'Clinic White', hex: '#FFFFFF' },
      { name: 'Calm Blue', hex: '#2563EB' },
      { name: 'Sky', hex: '#E0F2FE' },
      { name: 'Deep Slate', hex: '#0F172A' },
    ],
    typography: { heading: 'Plus Jakarta Sans — Bold', body: 'Inter — Regular, large sizes' },
    direction:
      'Reassuring and accessible. Calm blues on white, large readable type and a clear information hierarchy put timings, services and the appointment form within one or two taps for every patient.',
    previewAlt:
      'MediCare Clinic concept homepage: a clean white and blue hero with appointment button, clinic timings and location cards, a grid of healthcare services, doctor profile cards and an appointment form.',
    mobileAlt: 'MediCare Clinic concept on mobile, showing the hero, clinic timings and a Book Appointment button.',
  },
  {
    slug: 'prime-estates',
    name: 'Prime Estates',
    category: 'real-estate',
    industry: 'Real Estate',
    type: 'Real Estate Website Concept',
    description:
      'A professional real estate website concept designed to present property listings, business information, property enquiries, and contact details.',
    features: [
      'Property showcase',
      'Property listing cards',
      'Property details',
      'Enquiry forms',
      'About the agency',
      'Contact information',
    ],
    status: 'concept',
    demoUrl: null,
    domain: 'primeestates.demo',
    accent: '#C8A46A',
    stage: 'linear-gradient(150deg,#2b2418 0%,#17150f 55%,#0d0d0c 100%)',
    palette: [
      { name: 'Onyx', hex: '#121417' },
      { name: 'Champagne Gold', hex: '#C8A46A' },
      { name: 'Stone', hex: '#E7E5E4' },
      { name: 'Graphite', hex: '#2A2D33' },
    ],
    typography: { heading: 'Plus Jakarta Sans — Light, wide tracking', body: 'Inter — Regular' },
    direction:
      'Understated luxury. An onyx and champagne-gold palette, wide letter-spacing and full-bleed property imagery convey premium positioning, while a search bar and listing cards keep enquiries one click away.',
    previewAlt:
      'Prime Estates concept homepage: a dusk skyline hero with a property search bar, property listing cards with bedroom and area details, an about-the-agency section and an enquiry form.',
    mobileAlt: 'Prime Estates concept on mobile, showing the skyline hero, property search and a listing card.',
  },
]

export const capabilities: Feature[] = [
  {
    icon: Building2,
    title: 'Business Websites',
    description: 'Professional multi-page websites that present your services clearly and make it easy to get in touch.',
  },
  {
    icon: GraduationCap,
    title: 'Coaching Institute Websites',
    description: 'Course pages, faculty sections and admission enquiry forms designed for institutes and academies.',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Websites',
    description:
      'Product catalogue and online store websites, with checkout and payment options scoped to your requirements.',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Pages',
    description: 'Focused single pages for a campaign, launch or offer, built around one clear call-to-action.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant & Hospitality Websites',
    description: 'Menus, galleries, location details and reservation enquiries for restaurants, cafes and hospitality.',
  },
  {
    icon: PenTool,
    title: 'Custom Business Websites',
    description: 'Tailored layouts and features shaped around how your business works and what your customers need.',
  },
]

export const creativePrinciples = [
  {
    number: '01',
    title: 'Understand the Business',
    description: 'Every project starts with understanding the brand, customers, and objectives.',
  },
  {
    number: '02',
    title: 'Design With Purpose',
    description: 'Create a clear, attractive, and user-friendly digital experience.',
  },
  {
    number: '03',
    title: 'Build for Real Use',
    description: 'Develop responsive, functional, and maintainable websites.',
  },
]
