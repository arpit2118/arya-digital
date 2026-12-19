import { Info } from 'lucide-react'
import { projects } from '../../data/home'
import { routes } from '../../data/site'
import { ProjectCard } from '../cards/ProjectCard'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative scroll-mt-20 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-heading"
            eyebrow="Selected work"
            title="Selected Work & Creative Concepts."
            description="Explore how thoughtful design can transform the digital presence of different businesses."
          />
          <Reveal className="shrink-0">
            <Button to={routes.work} variant="secondary" arrow>
              See all work
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {projects.map((p, i) => (
            <RevealItem key={p.name} className={i === 2 ? 'md:col-span-2 lg:col-span-1' : undefined}>
              <ProjectCard {...p} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <p className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted sm:items-center">
            <Info className="mt-0.5 size-4 shrink-0 text-highlight sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">Demo designs:</strong> these are concept projects created by
              ARYA DIGITAL to demonstrate our design approach. They are not completed client projects.
            </span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
