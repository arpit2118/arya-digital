import { MessageCircle } from 'lucide-react'
import { overviewServices, servicesFaqs, servicesProcess } from '../../data/services'
import { routes } from '../../data/site'
import { ServiceCard } from '../cards/ServiceCard'
import { Timeline } from '../shared/Timeline'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { FAQAccordion } from '../ui/FAQAccordion'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/** Section 2 — four service cards that jump to each detail section. */
export function ExpertiseOverview() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative scroll-mt-16 border-y border-line bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-highlight/50 to-transparent"
      />
      <Container>
        <SectionHeading
          id="expertise-heading"
          eyebrow="Our expertise"
          align="center"
          title="Everything Your Business Needs to Build a Stronger Digital Presence."
          description="We focus on the digital essentials that help businesses look professional, become easier to discover, and maintain a reliable online presence."
        />
        {/* Single column until lg: six features per card need the width on tablets. */}
        <RevealGroup className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {overviewServices.map(({ cta, ...s }, i) => (
            <RevealItem key={s.id}>
              <ServiceCard {...s} index={i} ctaLabel={cta} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}

/** Section 7 — working process timeline. */
export function ServicesProcess() {
  return (
    <section aria-labelledby="services-process-heading" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="services-process-heading"
          eyebrow="How we work"
          align="center"
          title="A Clear Process. A Better Experience."
          description="We believe successful digital projects begin with clear communication and a structured approach."
        />
        <Timeline steps={servicesProcess} on="night" className="mt-16 lg:mt-20" />
      </Container>
    </section>
  )
}

/** Section 9 — FAQ accordion with a contact prompt. */
export function ServicesFAQ() {
  return (
    <section aria-labelledby="services-faq-heading" className="relative py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="services-faq-heading"
            eyebrow="FAQ"
            title="Frequently Asked Questions."
            description="Clear, honest answers about our services, timelines, pricing and support."
          />
          <Reveal delay={0.1} className="mt-8 rounded-2xl border border-line bg-card p-6">
            <MessageCircle className="size-6 text-highlight" aria-hidden="true" />
            <p className="mt-4 font-display text-lg font-semibold text-ink">Need a quote?</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Share your requirements and we&apos;ll recommend the right solution with a clear quote — before any
              work begins.
            </p>
            <Button to={routes.contact} className="mt-5" arrow>
              Request a Quote
            </Button>
          </Reveal>
        </div>
        <Reveal>
          <FAQAccordion items={servicesFaqs} />
        </Reveal>
      </Container>
    </section>
  )
}
