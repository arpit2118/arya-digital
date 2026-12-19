import {
  Building2,
  Code2,
  Compass,
  Dumbbell,
  Eye,
  FileText,
  GraduationCap,
  Hand,
  Info,
  LayoutTemplate,
  MapPin,
  PenTool,
  PhoneCall,
  RefreshCw,
  Rocket,
  Search,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { FAQ, Feature, ProcessStep, Service } from './home'
import { routes } from './site'

/**
 * All copy for the /services page. Deliberately free of invented numbers,
 * prices, rankings or client claims.
 */

/** Anchor ids — shared with homepage + footer links, so keep them stable. */
export const serviceIds = {
  web: 'website-development',
  gbp: 'google-business-profile',
  seo: 'local-seo',
  care: 'website-maintenance',
} as const

const anchor = (id: string) => `${routes.services}#${id}`

export interface OverviewService extends Service {
  cta: string
}

export const overviewServices: OverviewService[] = [
  {
    id: serviceIds.web,
    icon: Code2,
    title: 'Website Design & Development',
    description:
      'Professional, responsive websites designed to represent your brand, communicate your value, and convert visitors into potential enquiries.',
    features: [
      'Business Website Development',
      'Coaching Institute Websites',
      'Landing Page Development',
      'Custom Website Design',
      'Mobile-Responsive Layouts',
      'Contact and Enquiry Integration',
    ],
    href: anchor(serviceIds.web),
    cta: 'Explore Website Development',
  },
  {
    id: serviceIds.gbp,
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    description:
      'Help customers discover your business through an accurately structured and professionally maintained Google Business Profile.',
    features: [
      'Profile Setup and Configuration',
      'Business Information Optimization',
      'Categories and Services',
      'Business Description Optimization',
      'Photos and Updates Guidance',
      'Profile Management Support',
    ],
    href: anchor(serviceIds.gbp),
    cta: 'Explore Google Profile Services',
  },
  {
    id: serviceIds.seo,
    icon: Search,
    title: 'Local SEO',
    description:
      'Strengthen your local online visibility through relevant website optimization and a structured local SEO foundation.',
    features: [
      'Local Keyword Research',
      'On-Page SEO',
      'Location-Based Content Optimization',
      'Title and Meta Description Optimization',
      'Technical SEO Basics',
      'Local Search Presence Improvements',
    ],
    href: anchor(serviceIds.seo),
    cta: 'Explore Local SEO',
  },
  {
    id: serviceIds.care,
    icon: Wrench,
    title: 'Website Maintenance',
    description:
      'Keep your website updated, functional, and performing reliably as your business continues to evolve.',
    features: [
      'Website Content Updates',
      'Routine Website Checks',
      'Performance Monitoring',
      'Bug Fixes and Troubleshooting',
      'Technical Maintenance',
      'Agreed Ongoing Support',
    ],
    href: anchor(serviceIds.care),
    cta: 'Explore Website Maintenance',
  },
]

/** Short labels for the hero quick-jump chips. */
export const serviceJumpLinks = [
  { label: 'Websites', icon: Code2, href: anchor(serviceIds.web) },
  { label: 'Business Profile', icon: MapPin, href: anchor(serviceIds.gbp) },
  { label: 'Local SEO', icon: Search, href: anchor(serviceIds.seo) },
  { label: 'Maintenance', icon: Wrench, href: anchor(serviceIds.care) },
]

export interface IconPoint {
  icon: LucideIcon
  title: string
  description?: string
}

export interface ServiceDetailContent {
  id: string
  number: string
  title: string
  description: string
  list: { title: string; items: string[] }
  aside: { title: string; points?: IconPoint[]; text?: string }
  /** Honest expectation-setting line shown under the aside. */
  note?: string
  cta: { label: string; to: string }
}

export const websiteBuildTypes: IconPoint[] = [
  { icon: Building2, title: 'Business Websites' },
  { icon: GraduationCap, title: 'Coaching Institute Websites' },
  { icon: Dumbbell, title: 'Gym and Fitness Websites' },
  { icon: UtensilsCrossed, title: 'Restaurant Websites' },
  { icon: LayoutTemplate, title: 'Landing Pages' },
  { icon: PenTool, title: 'Custom Business Websites' },
]

export const serviceDetails = {
  web: {
    id: serviceIds.web,
    number: '01',
    title: "Your Website Is Your Business's Digital First Impression.",
    description:
      'Your website often shapes the first impression customers have of your business. We create professional, responsive, and user-friendly websites that communicate your brand clearly and make it easier for potential customers to take action.',
    list: {
      title: "What's Included",
      items: [
        'Modern UI/UX Design',
        'Responsive Development',
        'Mobile-Friendly Layouts',
        'Contact and Enquiry Forms',
        'WhatsApp Integration',
        'Basic On-Page SEO Setup',
        'Website Testing and Launch Support',
      ],
    },
    aside: {
      title: 'Built Around Your Goals',
      text: 'Every website starts with your business, your customers and the action you want visitors to take — whether that is a call, an enquiry, a visit or a booking.',
    },
    cta: { label: "Let's Build Your Website", to: routes.contact },
  },
  gbp: {
    id: serviceIds.gbp,
    number: '02',
    title: 'Make Your Business Easier to Discover Locally.',
    description:
      'Google Business Profile helps customers discover essential information about your business when they search locally. We help businesses set up and optimize their profiles with accurate information and a professional presentation.',
    list: {
      title: 'Our Optimization Services',
      items: [
        'Profile Setup and Configuration',
        'Business Name and Information Review',
        'Primary and Secondary Category Selection',
        'Business Description Optimization',
        'Products and Services Information',
        'Business Hours and Contact Details',
        'Photo and Update Guidance',
        'Profile Maintenance Support',
      ],
    },
    aside: {
      title: 'Why It Matters',
      points: [
        {
          icon: Info,
          title: 'Easier access to business information',
          description: 'Hours, location, contact details and services in one place.',
        },
        {
          icon: Eye,
          title: 'Better presentation in local search',
          description: 'A complete, accurate profile presents your business professionally.',
        },
        {
          icon: Hand,
          title: 'Improved customer convenience',
          description: 'Calls, directions and your website are a tap away.',
        },
        {
          icon: PhoneCall,
          title: 'More opportunities to connect',
          description: 'More chances for calls, visits and enquiries.',
        },
      ],
    },
    note: 'Google decides how and where profiles appear. We focus on accuracy, completeness and presentation — we never guarantee rankings, calls or customers.',
    cta: { label: 'Improve Your Business Profile', to: routes.contact },
  },
  seo: {
    id: serviceIds.seo,
    number: '03',
    title: 'Build a Stronger Presence in Local Search.',
    description:
      'Local SEO helps businesses improve their online relevance for searches connected to their services and locations. We focus on building a structured SEO foundation that helps search engines better understand your business.',
    list: {
      title: 'Our Local SEO Services',
      items: [
        'Local Keyword Research',
        'Website Title and Meta Optimization',
        'Heading Structure Optimization',
        'Location-Based Website Content',
        'Internal Linking',
        'Image Optimization',
        'Technical SEO Foundations',
        'Local Business Information Consistency',
      ],
    },
    aside: {
      title: 'Our Objective',
      text: 'To help businesses build a more relevant, accessible, and search-friendly online presence through consistent optimization.',
    },
    note: 'SEO is gradual, and rankings depend on many factors no agency controls. We don’t promise first-page positions or specific traffic growth.',
    cta: { label: 'Discuss Your SEO Requirements', to: routes.contact },
  },
  care: {
    id: serviceIds.care,
    number: '04',
    title: 'Your Website Needs Attention Even After Launch.',
    description:
      'A website is an ongoing digital asset. Regular maintenance helps keep it updated, functional, and aligned with your evolving business requirements.',
    list: {
      title: 'What We Help With',
      items: [
        'Website Content Updates',
        'Image and Text Changes',
        'Routine Website Checks',
        'Broken Link Checks',
        'Performance Review',
        'Technical Bug Fixes',
        'Agreed Maintenance Support',
      ],
    },
    aside: {
      title: 'Why Maintenance Matters',
      points: [
        { icon: FileText, title: 'Keeps website content relevant' },
        { icon: SearchCheck, title: 'Helps identify issues early' },
        { icon: ShieldCheck, title: 'Supports consistent website functionality' },
        { icon: RefreshCw, title: 'Makes future updates easier' },
      ],
    },
    cta: { label: 'Get Website Support', to: routes.contact },
  },
} satisfies Record<string, ServiceDetailContent>

export const servicesProcess: ProcessStep[] = [
  {
    number: '01',
    icon: Compass,
    title: 'Discover',
    description: 'Understand the business, goals, target audience, and requirements.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Plan',
    description: 'Define the solution, project scope, structure, and design direction.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Develop',
    description: 'Build and refine the digital solution with attention to usability, quality, and performance.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Support',
    description: 'Test the final solution, prepare it for launch, and provide agreed support.',
  },
]

export const servicesIndustries: Feature[] = [
  {
    icon: GraduationCap,
    title: 'Education & Coaching',
    description: 'Professional websites for institutes, academies, and educational businesses.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness & Wellness',
    description: 'Digital experiences for gyms, fitness studios, and wellness businesses.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurants & Cafes',
    description: 'Attractive websites for restaurants, cafes, and food businesses.',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare & Clinics',
    description: 'Clear and accessible websites for clinics and healthcare providers.',
  },
  {
    icon: Sparkles,
    title: 'Beauty & Lifestyle',
    description: 'Digital presence solutions for salons, spas, and beauty businesses.',
  },
  {
    icon: Building2,
    title: 'Real Estate & Professional Services',
    description: 'Business websites designed to present services and generate enquiries.',
  },
]

export const servicesFaqs: FAQ[] = [
  {
    question: 'What services does ARYA DIGITAL offer?',
    answer:
      'We offer four core services: website design and development, Google Business Profile optimization, local SEO, and website maintenance. You can choose a single service or combine them, depending on what your business needs right now.',
  },
  {
    question: 'How much does a business website cost?',
    answer:
      'Pricing depends on your requirements — the number of pages, the features you need, the complexity of the design and the overall scope. Rather than quote a generic figure, we prefer to understand your project first. Share your requirements and we will send a clear quote before any work begins.',
  },
  {
    question: 'How long does website development take?',
    answer:
      'Timelines depend on the size of the website, the features involved and how ready your content is. A focused business website usually takes a few weeks. After our first discussion, we share a realistic timeline so you know what to expect.',
  },
  {
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Every website we build is responsive and designed to work across mobile phones, tablets and desktops. We test layouts on different screen sizes before launch.',
  },
  {
    question: 'Can you optimize my existing Google Business Profile?',
    answer:
      'Yes. If you already have a profile and can give us access, we review your business information, categories, description, services, hours and photos, and improve them for accuracy and presentation. Google controls how profiles are displayed, so we focus on what can be improved rather than promising specific results.',
  },
  {
    question: 'Can you help my business improve its local SEO?',
    answer:
      'Yes. We work on local keyword research, page titles and meta descriptions, heading structure, location-based content and technical foundations. SEO is a gradual process influenced by competition and many other factors, so we never guarantee rankings — we focus on building a strong, consistent foundation.',
  },
  {
    question: 'Do you provide website maintenance after launch?',
    answer:
      'Yes. We offer maintenance support covering content updates, image and text changes, routine checks, broken link checks and technical fixes. The scope of support is agreed with you in advance, so there are no surprises.',
  },
  {
    question: 'How can I start a project with ARYA DIGITAL?',
    answer:
      'Simply reach out through our contact page. We will discuss your business and goals, recommend the right solution, agree on the scope and timeline, and then get started.',
  },
]
