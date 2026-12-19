import {
  BadgeCheck,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Eye,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  MessagesSquare,
  Palette,
  PenTool,
  RefreshCw,
  Rocket,
  Target,
  Users,
  Workflow,
} from 'lucide-react'
import type { Feature, ProcessStep } from './home'

export const storyParagraphs = [
  'Every day, people search online before choosing a business, exploring a service, or making a decision. Yet many businesses still lack a professional digital presence that truly represents their value.',
  'We started ARYA DIGITAL with a simple belief: building a strong online presence should be accessible to businesses of every size.',
  'Our goal is to help businesses move beyond basic online visibility by creating professional websites and practical digital solutions that support their growth.',
]

export const storyQuote =
  'We believe good design should do more than look attractive. It should communicate clearly, build trust, and help businesses create meaningful connections with their customers.'

export const whoWeAreParagraphs = [
  'ARYA DIGITAL is an independent digital solutions studio focused on helping businesses establish, improve, and maintain their digital presence.',
  'We bring together modern website development, thoughtful design, and practical digital strategies to create solutions aligned with real business needs.',
  'Whether a business is building its first website or improving an existing online presence, our approach begins with understanding its goals and finding the right digital solution.',
]

export const pillars: Feature[] = [
  {
    icon: PenTool,
    title: 'Design With Purpose',
    description: 'We create professional digital experiences with usability, clarity, and brand identity in mind.',
  },
  {
    icon: Cpu,
    title: 'Technology That Works',
    description: 'We use modern web technologies to develop responsive and reliable websites.',
  },
  {
    icon: Target,
    title: 'Solutions That Matter',
    description: 'We focus on practical digital solutions that support business objectives.',
  },
]

export const missionVision = [
  {
    icon: Rocket,
    label: 'Our Mission',
    title: 'Making Digital Growth More Accessible.',
    description:
      'Our mission is to empower businesses with professional websites and practical digital solutions that help them establish credibility, improve their online presence, and reach potential customers.',
  },
  {
    icon: Eye,
    label: 'Our Vision',
    title: 'Helping Businesses Build a Stronger Digital Future.',
    description:
      'Our vision is to become a trusted digital partner for businesses by delivering thoughtful digital experiences, maintaining transparency, and building lasting professional relationships.',
  },
] as const

export const values: Feature[] = [
  {
    icon: BadgeCheck,
    title: 'Quality First',
    description: 'We believe every project deserves careful attention, thoughtful design, and reliable execution.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparency',
    description: 'Clear communication, honest expectations, and straightforward project discussions.',
  },
  {
    icon: Users,
    title: 'Client-Focused Thinking',
    description: 'We begin by understanding the business and its goals before recommending solutions.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Improvement',
    description: 'We continuously explore better approaches, technologies, and ways to improve our work.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Relationships',
    description: 'We value trust, dependable support, and lasting relationships over short-term transactions.',
  },
]

export const differentiators: Feature[] = [
  {
    icon: Briefcase,
    title: 'Business-First Approach',
    description: 'We focus on business requirements instead of offering unnecessary technical complexity.',
  },
  {
    icon: Palette,
    title: 'Modern Design Philosophy',
    description: 'We create clean, contemporary, responsive digital experiences.',
  },
  {
    icon: Workflow,
    title: 'Transparent Process',
    description: 'We keep clients informed throughout the project lifecycle.',
  },
  {
    icon: LifeBuoy,
    title: 'Continued Support',
    description: 'Our relationship does not have to end when a website goes live.',
  },
]

export const approachSteps: ProcessStep[] = [
  {
    number: '01',
    icon: Compass,
    title: 'Understand',
    description: 'We learn about the business, its customers, goals, and requirements.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategize',
    description: 'We define the appropriate structure, design direction, and project scope.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Create',
    description: 'We develop the solution with attention to quality, usability, and performance.',
  },
  {
    number: '04',
    icon: LifeBuoy,
    title: 'Support',
    description: 'We help prepare the project for launch and provide agreed post-launch support.',
  },
]
