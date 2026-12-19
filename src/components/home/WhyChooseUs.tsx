import { reasons } from '../../data/home'
import { routes } from '../../data/site'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-60 size-[520px] -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="why-heading" eyebrow="Why ARYA DIGITAL" title="Why Businesses Choose ARYA DIGITAL." />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              We are a new, focused studio. Instead of big claims, we offer careful work, honest communication and
              support that continues after your website goes live.
            </p>
            <div className="mt-8">
              <Button to={routes.about} variant="secondary" arrow>
                More about us
              </Button>
            </div>
          </Reveal>
        </div>

        <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <RevealItem
              as="li"
              key={title}
              className={i % 2 === 1 ? 'sm:mt-10' : 'sm:mb-10'}
            >
              <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 right-4 font-display text-[5.5rem] leading-none font-extrabold text-ink/[0.035] transition-colors duration-500 group-hover:text-accent/10"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative inline-flex size-12 items-center justify-center rounded-xl border border-line bg-elevated text-highlight transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="relative mt-10 text-xl font-semibold tracking-tight text-ink">{title}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
