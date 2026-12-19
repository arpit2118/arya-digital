import type { Feature } from '../../data/home'
import { cn } from '../../lib/cn'

interface FeatureCardProps extends Feature {
  index?: number
  className?: string
}

/** Icon + title + text card used by value proposition, reasons and industries. */
export function FeatureCard({ icon: Icon, title, description, index, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        'group card-sheen relative h-full overflow-hidden rounded-2xl border border-line bg-card p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_60px_-30px_rgba(59,130,246,0.55)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/20"
      />
      <div className="relative flex items-start justify-between">
        <span className="inline-flex size-12 items-center justify-center rounded-xl border border-highlight/20 bg-accent/10 text-highlight transition-all duration-500 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
          <Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
        </span>
        {index !== undefined && (
          <span className="font-display text-sm font-semibold text-line transition-colors duration-500 group-hover:text-highlight/70">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-ink sm:text-xl">{title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
    </div>
  )
}
