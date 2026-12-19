import { pillars, whoWeAreParagraphs } from '../../data/about'
import { FeatureCard } from '../cards/FeatureCard'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WhoWeAre() {
  return (
    <section
      aria-labelledby="who-heading"
      className="relative overflow-hidden border-y border-line bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-highlight/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-40 size-[480px] rounded-full bg-accent/10 blur-[120px]"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHeading
            id="who-heading"
            eyebrow="Who we are"
            title="More Than Websites. We Build Digital Experiences."
          />
          <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px] lg:pt-10">
            {whoWeAreParagraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-ink/90' : undefined}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>

        <RevealGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20">
          {pillars.map((p, i) => (
            <RevealItem as="li" key={p.title}>
              <FeatureCard {...p} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
