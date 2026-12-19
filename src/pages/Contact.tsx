import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { contact } from '../data/site'
import { CTASection } from '../components/shared/CTASection'
import {
  ContactHero,
  ContactMethods,
  EnquirySection,
  enquiryHref,
  NextSteps,
} from '../components/contact/ContactSections'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'

export default function Contact() {
  useDocumentMeta({
    title: 'Contact Arya Digital | Start Your Digital Project',
    description:
      'Get in touch with Arya Digital for professional website development, Google Business Profile optimization, local SEO, and digital solutions.',
  })

  return (
    <>
      <ContactHero />
      <ContactMethods />
      <PhotoGallery
        id="contact-gallery-heading"
        eyebrow="Let's connect"
        title="Conversations That Start Great Projects."
        photos={pagePhotos.contact}
        tone="surface"
      />
      <EnquirySection />
      <NextSteps />
      <CTASection
        id="contact-cta-heading"
        title="Ready to Take Your Business Online?"
        description="Let's create a professional digital presence that helps your business make a lasting impression."
        primary={{ label: 'Start Your Project', to: enquiryHref }}
        secondary={{ label: 'Chat With Us', to: contact.whatsapp.href ?? 'https://wa.me/917004010967', external: true }}
      />
    </>
  )
}
