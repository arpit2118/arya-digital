import { industries, type Feature } from '../../data/home'
import { FeatureCard } from '../cards/FeatureCard'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface IndustriesSectionProps {
  id: string
  title: string
  description: string
  eyebrow?: string
  /** Defaults to the homepage industry copy. */
  items?: Feature[]
}

/** Six-industry card grid shared by the homepage, About and Services pages. */
export function IndustriesSection({
  id,
  title,
  description,
  eyebrow = 'Industries',
  items = industries,
}: IndustriesSectionProps) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden border-y border-line bg-surface py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
      />
      <Container className="relative">
        <SectionHeading id={id} eyebrow={eyebrow} align="center" title={title} description={description} />
        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((ind) => (
            <RevealItem as="li" key={ind.title}>
              <FeatureCard {...ind} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
