import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { routes } from '../data/site'
import { Capabilities, CreativeApproach, FeaturedProjects, WorkHero, WorkIntro } from '../components/work/WorkSections'
import { CTASection } from '../components/shared/CTASection'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'

export default function OurWork() {
  useDocumentMeta({
    title: 'Our Work | ARYA DIGITAL — Website Design Concepts & Portfolio',
    description:
      'Explore website design concepts by ARYA DIGITAL for coaching institutes, gyms, restaurants, salons, clinics and real estate businesses across Greater Noida, Noida and Delhi NCR.',
  })

  return (
    <>
      <WorkHero />
      <WorkIntro />
      <PhotoGallery
        id="work-gallery-heading"
        eyebrow="Industries we design for"
        title="Websites Inspired by Real Spaces."
        photos={pagePhotos.work}
        tone="surface"
      />
      <FeaturedProjects />
      <Capabilities />
      <CreativeApproach />
      <CTASection
        id="work-cta-heading"
        title="Have a Project in Mind?"
        description="Let's discuss your business goals and create a website that represents your brand professionally."
        primary={{ label: 'Start Your Project', to: routes.contact }}
        secondary={{ label: 'Contact Us', to: routes.contact }}
      />
    </>
  )
}
