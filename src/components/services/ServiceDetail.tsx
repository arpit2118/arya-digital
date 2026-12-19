import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Info, Quote } from 'lucide-react'
import type { IconPoint, ServiceDetailContent } from '../../data/services'
import { routes } from '../../data/site'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface ServiceDetailProps extends ServiceDetailContent {
  /** Illustration rendered beside the intro copy. */
  visual: ReactNode
  /** Put the visual on the left at desktop widths. */
  reverse?: boolean
  /** Section background — alternates down the page. */
  tone?: 'night' | 'surface'
  /** Optional block between the intro and the deliverables (e.g. "What We Can Build"). */
  children?: ReactNode
}

/**
 * Large service detail section: intro + illustration, then a deliverables
 * checklist beside a supporting "why" panel. Used for all four services.
 */
export function ServiceDetail({
  id,
  number,
  title,
  description,
  list,
  aside,
  note,
  cta,
  visual,
  reverse,
  tone = 'night',
  children,
}: ServiceDetailProps) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        'relative scroll-mt-16 overflow-hidden py-24 sm:py-32',
        tone === 'surface' && 'border-y border-line bg-surface',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-24 size-[520px] rounded-full bg-accent/10 blur-[130px]',
          reverse ? '-left-60' : '-right-60',
        )}
      />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className={cn(reverse && 'lg:order-2')}>
            <SectionHeading id={headingId} eyebrow={`Service ${number}`} title={title} description={description} />
            <Reveal delay={0.1} className="mt-9">
              <Button to={cta.to} size="lg" arrow>
                {cta.label}
              </Button>
            </Reveal>
          </div>
          <Reveal delay={0.15} className={cn('min-w-0', reverse && 'lg:order-1')}>
            {visual}
          </Reveal>
        </div>

        {children}

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
          <Reveal className="card-sheen flex flex-col rounded-3xl border border-line bg-card p-7 sm:p-9">
            <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">{list.title}</h3>
            <RevealGroup as="ul" gap={0.05} className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {list.items.map((item) => (
                <RevealItem as="li" key={item} className="flex items-start gap-3 text-[15px] text-ink/90">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-highlight">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="mt-auto pt-8">
              <p className="flex flex-col gap-2 border-t border-line pt-6 text-[15px] text-muted sm:flex-row sm:items-center sm:justify-between">
                Not sure which option fits your business?
                <Link
                  to={routes.contact}
                  className="group inline-flex items-center gap-1.5 font-semibold text-highlight transition-colors duration-300 hover:text-ink"
                >
                  Ask us
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative flex flex-col overflow-hidden rounded-3xl border border-highlight/25 bg-linear-to-br from-accent/15 via-card to-card p-7 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-highlight/70 to-transparent"
            />
            <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">{aside.title}</h3>
            {aside.text && (
              <blockquote className="mt-6 flex gap-4">
                <Quote className="size-6 shrink-0 text-highlight" aria-hidden="true" />
                <p className="text-base leading-relaxed text-[#c3d0e2] sm:text-lg">{aside.text}</p>
              </blockquote>
            )}
            {aside.points && <PointList points={aside.points} />}
            {note && (
              <div className="mt-auto pt-7">
                <p className="flex gap-2.5 border-t border-line/80 pt-5 text-[13px] leading-relaxed text-muted">
                  <Info className="mt-0.5 size-4 shrink-0 text-highlight/80" aria-hidden="true" />
                  {note}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function PointList({ points }: { points: IconPoint[] }) {
  return (
    <ul className="mt-6 space-y-5">
      {points.map(({ icon: Icon, title, description }) => (
        <li key={title} className="flex gap-4">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-highlight/20 bg-accent/10 text-highlight">
            <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className={cn(!description && 'self-center')}>
            <p className="text-[15px] font-semibold text-ink">{title}</p>
            {description && <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

/** "What We Can Build" tiles for the website service. */
export function BuildTypes({ title, items }: { title: string; items: IconPoint[] }) {
  return (
    <div className="mt-16 lg:mt-24">
      <Reveal>
        <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">{title}</h3>
      </Reveal>
      <RevealGroup as="ul" gap={0.06} className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {items.map(({ icon: Icon, title: label }, i) => (
          <RevealItem as="li" key={label}>
            <div className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-line bg-card p-4 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_50px_-30px_rgba(59,130,246,0.6)] sm:p-5">
              <div className="flex items-start justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-xl border border-highlight/20 bg-accent/10 text-highlight transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-xs font-semibold text-line transition-colors duration-500 group-hover:text-highlight/70"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[15px] leading-snug font-semibold text-ink">{label}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  )
}
