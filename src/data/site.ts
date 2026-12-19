/**
 * Site-wide configuration. Anything marked PLACEHOLDER must be replaced with
 * real details before launch — nothing here is invented.
 */

export const site = {
  name: 'ARYA DIGITAL',
  tagline: 'Building Digital Presence. Growing Businesses.',
  location: 'Dadri / Greater Noida, India',
  serviceArea: 'Dadri, Greater Noida, Noida & Delhi NCR',
} as const

/** Contact + social details. `href: null` means "not provided yet". */
export const contact = {
  email: { label: 'arpitarya326@gmail.com', href: 'mailto:arpitarya326@gmail.com' as string | null },
  phone: { label: '+91 7004010967', href: 'tel:+917004010967' as string | null },
  whatsapp: { label: '+91 7004010967', href: 'https://wa.me/917004010967' as string | null },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arpit-arya-69a34721b/' },
}

export const socials = [
  { name: 'LinkedIn', href: contact.linkedin.href as string | null },
  { name: 'WhatsApp', href: contact.whatsapp.href },
] as const

export const routes = {
  home: '/',
  about: '/about',
  services: '/services',
  work: '/our-work',
  contact: '/contact',
} as const

export const navLinks = [
  { label: 'Home', to: routes.home },
  { label: 'About Us', to: routes.about },
  { label: 'Services', to: routes.services },
  { label: 'Our Work', to: routes.work },
  { label: 'Contact', to: routes.contact },
] as const
