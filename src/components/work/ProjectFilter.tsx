import { m } from 'motion/react'
import { cn } from '../../lib/cn'
import { ease } from '../../lib/motion'

interface FilterOption<T extends string> {
  id: T
  label: string
}

interface ProjectFilterProps<T extends string> {
  options: readonly FilterOption<T>[]
  value: T
  onChange: (id: T) => void
  counts: Record<T, number>
  /** Accessible name for the button group. */
  label?: string
}

/**
 * Segmented filter. Horizontally scrollable on small screens, wraps on larger
 * ones. Uses toggle buttons (aria-pressed) so state is announced.
 */
export function ProjectFilter<T extends string>({
  options,
  value,
  onChange,
  counts,
  label = 'Filter projects by industry',
}: ProjectFilterProps<T>) {
  return (
    <div className="relative -mx-5 sm:mx-0">
      <div
        role="group"
        aria-label={label}
        className="flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {options.map((o) => {
          const active = o.id === value
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.id)}
              className={cn(
                'relative isolate flex h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-300 sm:px-5',
                active
                  ? 'border-transparent text-white'
                  : 'border-line bg-surface/70 text-muted hover:border-highlight/40 hover:text-ink',
              )}
            >
              {active && (
                <m.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease }}
                  className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_8px_24px_-8px_rgba(59,130,246,0.8)]"
                />
              )}
              <span className="relative">{o.label}</span>
              <span
                className={cn(
                  'relative rounded-full px-1.5 py-0.5 text-[11px] leading-none font-bold',
                  active ? 'bg-white/20 text-white' : 'bg-line/60 text-muted',
                )}
              >
                {counts[o.id]}
                <span className="sr-only">{counts[o.id] === 1 ? ' project' : ' projects'}</span>
              </span>
            </button>
          )
        })}
      </div>
      {/* fade hint that the row scrolls on mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-night to-transparent sm:hidden"
      />
    </div>
  )
}
