import { services } from '../../data/home'
import { routes } from '../../data/site'
import { ServiceCard } from '../cards/ServiceCard'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ServicesOverview() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 border-y border-line bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-highlight/50 to-transparent"
      />
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          align="center"
          title="Digital Solutions Designed Around Your Business."
          description="Everything you need to establish, strengthen, and maintain your digital presence."
        />
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {services.map((s, i) => (
            <RevealItem key={s.id}>
              <ServiceCard {...s} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-12 flex justify-center">
          <Button to={routes.services} variant="secondary" arrow>
            View all services
          </Button>
        </div>
      </Container>
    </section>
  )
}
