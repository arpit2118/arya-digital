import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import type { Service } from '../../data/home'

interface ServiceCardProps extends Service {
  index: number
  /** Link text; defaults to "Learn More" (homepage). */
  ctaLabel?: string
}

export function ServiceCard({
  id,
  icon: Icon,
  title,
  description,
  features,
  href,
  index,
  ctaLabel,
}: ServiceCardProps) {
  const headingId = `service-${id}`
  return (
    <article
      aria-labelledby={headingId}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/50 sm:p-9"
    >
      {/* hover glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(600px circle at 0% 0%, rgba(59,130,246,0.14), transparent 45%)',
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-highlight text-white shadow-[0_12px_30px_-10px_rgba(59,130,246,0.8)]">
          <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className="font-display text-sm font-semibold tracking-wider text-muted">
          {String(index + 1).padStart(2, '0')}
          <span className="text-line"> / 04</span>
        </span>
      </div>

      <h3 id={headingId} className="relative mt-8 text-[1.4rem] leading-snug font-bold tracking-tight text-ink sm:text-2xl">
        {title}
      </h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{description}</p>

      <ul className="relative mt-7 grid gap-3 border-t border-line pt-7 sm:grid-cols-2">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink/90">
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-highlight">
              <Check className="size-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <Link
        to={href}
        className="relative mt-auto inline-flex items-center gap-1.5 self-start pt-8 text-[15px] font-semibold text-highlight transition-colors duration-300 hover:text-ink"
        // A custom label is already descriptive; the generic one needs context.
        aria-label={ctaLabel ? undefined : `Learn more about ${title}`}
      >
        {ctaLabel ?? 'Learn More'}
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </article>
  )
}
