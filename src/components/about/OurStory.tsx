import { Quote } from 'lucide-react'
import { storyParagraphs, storyQuote } from '../../data/about'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { StoryVisual } from './StoryVisual'

export function OurStory() {
  return (
    <section aria-labelledby="story-heading" className="relative overflow-x-clip pt-8 pb-20 sm:pt-12 sm:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 xl:gap-24">
        <div>
          <SectionHeading id="story-heading" eyebrow="Our story" title="Why We Started ARYA DIGITAL." />
          <Reveal delay={0.1} className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
            {storyParagraphs.map((p, i) => (
              <p key={i} className={i === 1 ? 'text-ink/90' : undefined}>
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="relative mt-9 rounded-2xl border border-line bg-card/70 py-6 pr-6 pl-6 sm:pl-16">
              <Quote
                className="mb-3 size-6 text-highlight sm:absolute sm:top-6 sm:left-6 sm:mb-0"
                aria-hidden="true"
              />
              <p className="font-display text-lg leading-snug font-semibold text-ink sm:text-xl">{storyQuote}</p>
            </blockquote>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <StoryVisual />
        </Reveal>
      </Container>
    </section>
  )
}
