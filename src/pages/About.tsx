import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { routes } from '../data/site'
import { AboutHero } from '../components/about/AboutHero'
import { OurStory } from '../components/about/OurStory'
import { WhoWeAre } from '../components/about/WhoWeAre'
import { MissionVision } from '../components/about/MissionVision'
import { CoreValues } from '../components/about/CoreValues'
import { WhatMakesUsDifferent } from '../components/about/WhatMakesUsDifferent'
import { OurApproach } from '../components/about/OurApproach'
import { IndustriesSection } from '../components/shared/IndustriesSection'
import { CTASection } from '../components/shared/CTASection'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'

export default function About() {
  useDocumentMeta({
    title: 'About Us | ARYA DIGITAL — Independent Digital Studio in Greater Noida',
    description:
      'Learn about ARYA DIGITAL, an independent digital solutions studio helping businesses in Dadri, Greater Noida, Noida and Delhi NCR build professional websites and stronger local visibility.',
  })

  return (
    <>
      <AboutHero />
      <OurStory />
      <WhoWeAre />
      <PhotoGallery
        id="about-gallery-heading"
        eyebrow="Behind the scenes"
        title="The People and Process Behind Our Work."
        photos={pagePhotos.about}
        tone="surface"
      />
      <MissionVision />
      <CoreValues />
      <WhatMakesUsDifferent />
      <IndustriesSection
        id="about-industries-heading"
        eyebrow="Who we work with"
        title="Supporting Businesses Across Different Industries."
        description="Every industry has different customers, challenges, and goals. We aim to create digital experiences that reflect the unique identity of each business."
      />
      <OurApproach />
      <CTASection
        id="about-cta-heading"
        title="Let's Build Something Meaningful Together."
        description="Whether you're starting from scratch or looking to improve your existing digital presence, we'd love to understand your goals and explore how we can help."
        primary={{ label: 'Start Your Project', to: routes.contact }}
        secondary={{ label: 'Explore Our Services', to: routes.services }}
      />
    </>
  )
}
