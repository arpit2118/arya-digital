import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { Hero } from '../components/home/Hero'
import { ValueProposition } from '../components/home/ValueProposition'
import { ServicesOverview } from '../components/home/ServicesOverview'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { Process } from '../components/home/Process'
import { FeaturedWork } from '../components/home/FeaturedWork'
import { Industries } from '../components/home/Industries'
import { FAQSection } from '../components/home/FAQSection'
import { FinalCTA } from '../components/home/FinalCTA'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'

export default function Home() {
  useDocumentMeta({
    title: 'ARYA DIGITAL | Website Development & Local SEO Agency in Greater Noida',
    description:
      'ARYA DIGITAL builds modern, mobile-first websites and strengthens local visibility with Google Business Profile optimization, local SEO and website maintenance for businesses in Dadri, Greater Noida, Noida and Delhi NCR.',
  })

  return (
    <>
      <Hero />
      <ValueProposition />
      <PhotoGallery
        id="home-gallery-heading"
        eyebrow="Inside the studio"
        title="Building Digital Experiences for Real Businesses."
        description="From planning sessions to launch day, every project is shaped around the people and businesses it serves."
        photos={pagePhotos.home}
        tone="surface"
      />
      <ServicesOverview />
      <WhyChooseUs />
      <Process />
      <FeaturedWork />
      <Industries />
      <FAQSection />
      <FinalCTA />
    </>
  )
}
