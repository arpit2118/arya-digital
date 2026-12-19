import { values } from '../../data/about'
import { cn } from '../../lib/cn'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function CoreValues() {
  return (
    <section
      aria-labelledby="values-heading"
      className="relative overflow-hidden border-y border-line bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_top,#000,transparent_65%)]"
      />
      <Container className="relative">
        <SectionHeading
          id="values-heading"
          eyebrow="What guides us"
          align="center"
          title="The Principles Behind Everything We Build."
        />

        {/* 2 wide cards on top, 3 below on desktop */}
        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {values.map(({ icon: Icon, title, description }, i) => {
            const wide = i < 2
            return (
              <RevealItem
                as="li"
                key={title}
                className={cn(wide ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'sm:col-span-2 lg:col-span-2')}
              >
                <div
                  className={cn(
                    'group card-sheen relative flex h-full overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_60px_-30px_rgba(59,130,246,0.55)] sm:p-8',
                    wide ? 'flex-col sm:flex-row sm:gap-6 lg:items-start' : 'flex-col',
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/20"
                  />
                  <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-highlight/20 bg-accent/10 text-highlight transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white">
                    <Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className={cn('relative', wide ? 'mt-6 sm:mt-0' : 'mt-6')}>
                    <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-6 bottom-5 font-display text-sm font-semibold text-line transition-colors duration-500 group-hover:text-highlight/70"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
