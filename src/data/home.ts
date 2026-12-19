import {
  Building2,
  Code2,
  Compass,
  Dumbbell,
  GraduationCap,
  Handshake,
  LayoutTemplate,
  LifeBuoy,
  MapPin,
  MessagesSquare,
  Palette,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Stethoscope,
  Target,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { routes } from './site'

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export interface Service extends Feature {
  id: string
  features: string[]
  href: string
}

export interface ProcessStep {
  number: string
  icon: LucideIcon
  title: string
  description: string
}

export type ProjectTheme = 'fitness' | 'academy' | 'restaurant'

export interface Project {
  name: string
  category: string
  concept: string
  theme: ProjectTheme
  href: string
}

export interface FAQ {
  question: string
  answer: string
}

export const valueProps: Feature[] = [
  {
    icon: LayoutTemplate,
    title: 'Modern Website Design',
    description: 'Beautiful, professional websites that represent your brand and build credibility.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Experience',
    description: 'Responsive experiences designed to work smoothly across mobile, tablet, and desktop.',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile',
    description:
      'Help customers discover and connect with your business through a well-optimized Google Business Profile.',
  },
  {
    icon: Search,
    title: 'Local Search Visibility',
    description: 'Improve your local digital presence through structured SEO foundations.',
  },
]

export const services: Service[] = [
  {
    id: 'website-development',
    icon: Code2,
    title: 'Website Design & Development',
    description:
      'Modern, responsive, and conversion-focused websites designed to turn visitors into potential customers.',
    features: ['Business Websites', 'Landing Pages', 'Coaching Institute Websites', 'Custom Website Development'],
    href: `${routes.services}#website-development`,
  },
  {
    id: 'google-business-profile',
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    description:
      'Make it easier for local customers to discover your business and find essential information online.',
    features: [
      'Profile Setup',
      'Business Information Optimization',
      'Category and Service Setup',
      'Profile Management Guidance',
    ],
    href: `${routes.services}#google-business-profile`,
  },
  {
    id: 'local-seo',
    icon: Search,
    title: 'Local SEO',
    description:
      'Build a stronger local search presence with structured optimization and relevant business information.',
    features: ['On-Page SEO Foundations', 'Local Keyword Research', 'Location-Based Content', 'Technical SEO Basics'],
    href: `${routes.services}#local-seo`,
  },
  {
    id: 'website-maintenance',
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Keep your website updated, secure, and functioning smoothly as your business evolves.',
    features: ['Content Updates', 'Performance Checks', 'Technical Maintenance', 'Ongoing Support'],
    href: `${routes.services}#website-maintenance`,
  },
]

export const reasons: Feature[] = [
  {
    icon: Target,
    title: 'Business-Focused Approach',
    description: 'We focus on understanding business goals before designing digital solutions.',
  },
  {
    icon: Palette,
    title: 'Modern & Professional Design',
    description: 'We create clean, responsive, and visually impressive digital experiences.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparent Communication',
    description: 'Clear project discussions, honest timelines, and straightforward communication.',
  },
  {
    icon: LifeBuoy,
    title: 'Continued Support',
    description: 'We aim to build long-term relationships through reliable support.',
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    icon: Compass,
    title: 'Discover',
    description: 'Understand the business, target audience, and project requirements.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Plan',
    description: 'Define the structure, design direction, and project roadmap.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Develop',
    description: 'Build a responsive and professional website using modern technologies.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
    description: 'Test the website, prepare it for launch, and provide handover support.',
  },
]

export const projects: Project[] = [
  {
    name: 'IronCore Fitness',
    category: 'Gym & Fitness Website',
    concept: 'Premium fitness website with membership information, training programs, and enquiry functionality.',
    theme: 'fitness',
    href: `${routes.work}/ironcore-fitness`,
  },
  {
    name: 'BrightPath Academy',
    category: 'Education & Coaching Website',
    concept:
      'Professional coaching institute website featuring courses, faculty information, and admission enquiries.',
    theme: 'academy',
    href: `${routes.work}/brightpath-academy`,
  },
  {
    name: 'The Urban Plate',
    category: 'Restaurant Website',
    concept: 'Modern restaurant website with menu presentation, restaurant information, and reservation enquiries.',
    theme: 'restaurant',
    href: `${routes.work}/the-urban-plate`,
  },
]

export const industries: Feature[] = [
  {
    icon: GraduationCap,
    title: 'Education & Coaching',
    description: 'Course pages, faculty profiles and admission enquiry forms for institutes and academies.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness & Wellness',
    description: 'Membership plans, training programs and trial enquiries for gyms and studios.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurants & Cafes',
    description: 'Menu presentation, location details and table reservation enquiries.',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare & Clinics',
    description: 'Doctor profiles, treatments, timings and appointment requests.',
  },
  {
    icon: Sparkles,
    title: 'Beauty & Lifestyle',
    description: 'Service menus, galleries and booking enquiries for salons and parlours.',
  },
  {
    icon: Building2,
    title: 'Real Estate & Professional Services',
    description: 'Listings, portfolios and lead capture for agents, interior designers and consultants.',
  },
]

export const faqs: FAQ[] = [
  {
    question: 'What services does ARYA DIGITAL provide?',
    answer:
      'We design and develop websites, set up and optimise Google Business Profiles, build local SEO foundations, and provide ongoing website maintenance — everything a business needs to establish and grow its digital presence.',
  },
  {
    question: 'How long does it take to build a website?',
    answer:
      'It depends on the number of pages, features and how ready your content is. A focused business website usually takes a few weeks. We share a clear, honest timeline after our first discussion — before any work begins.',
  },
  {
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Every website we build is designed mobile-first and tested across phones, tablets and desktops, so it looks and works great on every screen.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Absolutely. We review your current website, keep what works, and redesign the structure, visuals and performance to better represent your business today.',
  },
  {
    question: 'Do you provide website maintenance?',
    answer:
      'Yes. We offer content updates, performance checks, technical maintenance and ongoing support so your website stays updated and secure.',
  },
  {
    question: 'How can I get started with ARYA DIGITAL?',
    answer:
      "Simply reach out through our contact page. We'll discuss your business, goals and requirements, then recommend the right solution and next steps — no pressure, no jargon.",
  },
]

export const trustPoints = [
  { icon: Smartphone, label: 'Mobile-first by default' },
  { icon: MessagesSquare, label: 'Clear, honest timelines' },
  { icon: Handshake, label: 'Support after launch' },
]
