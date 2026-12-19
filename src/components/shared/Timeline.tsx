import { m } from 'motion/react'
import type { ProcessStep } from '../../data/home'
import { ease, fadeUp, inView, stagger } from '../../lib/motion'

/**
 * Numbered step timeline: horizontal with a drawn connector on desktop,
 * vertical with a left rail on mobile/tablet. Used by the homepage process
 * and the About page approach.
 */
interface TimelineProps {
  steps: ProcessStep[]
  className?: string
  /** Background the timeline sits on, so the node "cut-out" ring matches it. */
  on?: 'surface' | 'night'
  /** Desktop column count (defaults to 4). */
  columns?: 3 | 4
}

export function Timeline({ steps, className, on = 'surface', columns = 4 }: TimelineProps) {
  const cols = columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
  // Connector runs between the first and last node centres.
  const inset = columns === 3 ? 'right-[16.667%] left-[16.667%]' : 'right-[12.5%] left-[12.5%]'
  const ring =
    on === 'surface'
      ? 'shadow-[0_0_0_6px_var(--color-surface),0_0_30px_-4px_rgba(59,130,246,0.6)]'
      : 'shadow-[0_0_0_6px_var(--color-night),0_0_30px_-4px_rgba(59,130,246,0.6)]'
  return (
    <m.div
      className={`relative ${className ?? ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      variants={stagger(0.15, 0.2)}
    >
      {/* Connector — horizontal on desktop */}
      <m.div
        aria-hidden="true"
        className={`absolute top-7 ${inset} hidden h-px origin-left bg-gradient-to-r from-accent via-highlight to-accent/30 lg:block`}
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, ease } } }}
      />
      {/* Connector — vertical on mobile/tablet */}
      <m.div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-7 w-px origin-top bg-gradient-to-b from-accent via-highlight to-accent/20 lg:hidden"
        variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1, transition: { duration: 1.4, ease } } }}
      />

      <m.ol className={`relative grid gap-10 ${cols} lg:gap-8`} variants={stagger(0.15, 0.2)}>
        {steps.map(({ number, icon: Icon, title, description }) => (
          <m.li
            key={number}
            variants={fadeUp}
            className="group relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
          >
            <div className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-accent/60 bg-card text-highlight ${ring} transition-all duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-white`}>
              <Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div className="pt-1 lg:mt-8 lg:pt-0">
              <p className="font-display text-sm font-bold tracking-wider text-highlight">
                <span className="sr-only">Step </span>
                {number}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">{title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted lg:mx-auto">{description}</p>
            </div>
          </m.li>
        ))}
      </m.ol>
    </m.div>
  )
}
