import { approachSteps } from '../../data/about'
import { Timeline } from '../shared/Timeline'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function OurApproach() {
  return (
    <section aria-labelledby="approach-heading" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="approach-heading"
          eyebrow="Our approach"
          align="center"
          title="Good Work Begins With Understanding."
          description="Every project follows the same clear path, so you know what is happening and what comes next."
        />
        <Timeline steps={approachSteps} on="night" className="mt-16 lg:mt-20" />
      </Container>
    </section>
  )
}
