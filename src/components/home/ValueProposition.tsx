import { valueProps } from '../../data/home'
import { FeatureCard } from '../cards/FeatureCard'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ValueProposition() {
  return (
    <section aria-labelledby="value-heading" className="relative pt-12 pb-24 sm:pt-16 sm:pb-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <SectionHeading
            id="value-heading"
            eyebrow="Why it matters"
            title="Your Business Deserves More Than Just An Online Presence."
          />
          <p className="text-base leading-relaxed text-muted sm:text-lg lg:pb-2">
            We combine thoughtful design, modern technology, and digital strategy to help businesses stand out in an
            increasingly competitive world.
          </p>
        </div>
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <RevealItem key={v.title}>
              <FeatureCard {...v} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
