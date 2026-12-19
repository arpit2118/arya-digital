import { differentiators } from '../../data/about'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectBoard } from './ProjectBoard'

export function WhatMakesUsDifferent() {
  return (
    <section aria-labelledby="different-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-60 size-[560px] rounded-full bg-accent/10 blur-[130px]"
      />
      <Container className="relative">
        <SectionHeading
          id="different-heading"
          eyebrow="What makes us different"
          title="A Practical Approach to Digital Solutions."
          description="No jargon, no unnecessary complexity — just clear thinking, modern design and a process you can follow at every step."
        />

        <div className="mt-14 grid items-start gap-10 lg:mt-16 lg:grid-cols-[0.95fr_1.25fr] lg:gap-12">
          <Reveal className="lg:sticky lg:top-28">
            <ProjectBoard />
            <p className="mt-3 text-center text-xs text-muted">
              Illustrative example of how we keep you informed during a project.
            </p>
          </Reveal>

          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2">
            {differentiators.map(({ icon: Icon, title, description }, i) => (
              <RevealItem as="li" key={title}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-highlight/0 to-transparent transition-colors duration-700 group-hover:via-highlight/70"
                  />
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-highlight text-white shadow-[0_12px_30px_-12px_rgba(59,130,246,0.9)] transition-transform duration-500 group-hover:scale-105">
                      <Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span aria-hidden="true" className="font-display text-sm font-semibold text-line">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">{title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  )
}
