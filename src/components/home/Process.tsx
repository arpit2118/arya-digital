import { processSteps } from '../../data/home'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Timeline } from '../shared/Timeline'

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="relative border-y border-line bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="process-heading"
          eyebrow="Our process"
          align="center"
          title="From Idea to Online Presence."
          description="A simple, transparent four-step process — so you always know what happens next."
        />
        <Timeline steps={processSteps} className="mt-16 lg:mt-20" />
      </Container>
    </section>
  )
}
