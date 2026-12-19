import { missionVision } from '../../data/about'
import { cn } from '../../lib/cn'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'

export function MissionVision() {
  return (
    <section aria-label="Our mission and vision" className="relative py-24 sm:py-32">
      <Container>
        <RevealGroup className="grid gap-6 lg:grid-cols-2" gap={0.15}>
          {missionVision.map(({ icon: Icon, label, title, description }, i) => {
            const primary = i === 0
            const headingId = `mv-${i}`
            return (
              <RevealItem key={label}>
                <article
                  aria-labelledby={headingId}
                  className={cn(
                    'group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-8 transition-all duration-500 hover:-translate-y-1 sm:p-11',
                    primary
                      ? 'border-highlight/30 bg-gradient-to-br from-[#16264a] via-card to-card'
                      : 'border-line bg-card hover:border-accent/40',
                  )}
                >
                  {/* glow */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'absolute -z-10 size-80 rounded-full blur-[90px] transition-opacity duration-700',
                      primary
                        ? '-top-24 -right-24 bg-accent/35 opacity-80 group-hover:opacity-100'
                        : '-bottom-28 -left-24 bg-highlight/15 opacity-60 group-hover:opacity-100',
                    )}
                  />
                  {/* concentric rings decoration */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 -z-10 size-56 rounded-full border border-white/[0.05] shadow-[0_0_0_28px_rgba(255,255,255,0.015),0_0_0_56px_rgba(255,255,255,0.012)]"
                  />

                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        'inline-flex size-14 items-center justify-center rounded-2xl',
                        primary
                          ? 'bg-gradient-to-br from-accent to-highlight text-white shadow-[0_12px_30px_-10px_rgba(59,130,246,0.9)]'
                          : 'border border-highlight/25 bg-accent/10 text-highlight',
                      )}
                    >
                      <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold tracking-[0.18em] text-highlight uppercase">{label}</p>
                  </div>
                  <h2
                    id={headingId}
                    className="mt-10 text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[2.1rem]"
                  >
                    {title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">{description}</p>
                </article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
