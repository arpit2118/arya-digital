import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { routes } from '../data/site'
import { serviceDetails, servicesIndustries, websiteBuildTypes } from '../data/services'
import { ServicesHero } from '../components/services/ServicesHero'
import { ExpertiseOverview, ServicesFAQ, ServicesProcess } from '../components/services/ServicesSections'
import { BuildTypes, ServiceDetail } from '../components/services/ServiceDetail'
import {
  BusinessProfileVisual,
  LocalSeoVisual,
  MaintenanceVisual,
  WebsiteVisual,
} from '../components/services/visuals/ServiceVisuals'
import { IndustriesSection } from '../components/shared/IndustriesSection'
import { CTASection } from '../components/shared/CTASection'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'

export default function Services() {
  useDocumentMeta({
    title: 'Services | ARYA DIGITAL — Website Development, Google Business Profile & Local SEO',
    description:
      'Explore ARYA DIGITAL services: website design and development, Google Business Profile optimization, local SEO and website maintenance for businesses in Dadri, Greater Noida, Noida and Delhi NCR.',
  })

  return (
    <>
      <ServicesHero />
      <ExpertiseOverview />
      <PhotoGallery
        id="services-gallery-heading"
        eyebrow="Services in action"
        title="Hands-On Support at Every Stage."
        photos={pagePhotos.services}
        tone="surface"
      />

      <ServiceDetail {...serviceDetails.web} visual={<WebsiteVisual />}>
        <BuildTypes title="What We Can Build" items={websiteBuildTypes} />
      </ServiceDetail>
      <ServiceDetail {...serviceDetails.gbp} visual={<BusinessProfileVisual />} tone="surface" reverse />
      <ServiceDetail {...serviceDetails.seo} visual={<LocalSeoVisual />} />
      <ServiceDetail {...serviceDetails.care} visual={<MaintenanceVisual />} tone="surface" reverse />

      <ServicesProcess />
      <IndustriesSection
        id="services-industries-heading"
        eyebrow="Industries we serve"
        title="Solutions Designed for Different Business Needs."
        description="Different businesses need different digital experiences. We aim to create solutions that reflect each business's identity, services, and customers."
        items={servicesIndustries}
      />
      <ServicesFAQ />
      <CTASection
        id="services-cta-heading"
        title="Let's Find the Right Digital Solution for Your Business."
        description="Tell us what you're looking to build or improve. We'll understand your requirements and help you explore the right next step."
        primary={{ label: 'Start Your Project', to: routes.contact }}
        secondary={{ label: 'Contact Us', to: routes.contact }}
      />
    </>
  )
}
