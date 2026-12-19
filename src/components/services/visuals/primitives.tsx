import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { cn } from '../../../lib/cn'
import { ease } from '../../../lib/motion'

/** Wrapper for decorative illustrations: one accessible image, hidden internals. */
export function VisualFrame({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div role="img" aria-label={label} className={cn('relative mx-auto w-full', className)}>
      <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-accent/20 blur-[90px]" />
      {children}
    </div>
  )
}

/** Fades a layer in, either on mount (hero) or when scrolled into view. */
export function Layer({
  className,
  children,
  delay = 0,
  from = 'up',
  onMount,
}: {
  className?: string
  children: ReactNode
  delay?: number
  from?: 'up' | 'down' | 'left' | 'right'
  onMount?: boolean
}) {
  const offset = { up: { y: 36 }, down: { y: -24 }, left: { x: -30 }, right: { x: 30 } }[from]
  const hidden = { opacity: 0, ...offset }
  const shown = { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, ease, delay } }
  return (
    <m.div
      className={cn('absolute', className)}
      initial={hidden}
      {...(onMount ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: '0px 0px -60px 0px' } })}
    >
      {children}
    </m.div>
  )
}

export const floatCard =
  'rounded-2xl border border-line bg-elevated/95 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)] backdrop-blur'

/** Browser chrome with traffic lights and an address bar. */
export function BrowserFrame({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-card shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(96,165,250,0.07)]',
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="size-2 rounded-full bg-line sm:size-2.5" />
        <span className="size-2 rounded-full bg-line sm:size-2.5" />
        <span className="size-2 rounded-full bg-line sm:size-2.5" />
        <div className="ml-2 flex min-w-0 flex-1 items-center gap-2 rounded-md bg-night px-2.5 py-1 text-[9px] text-muted sm:ml-3 sm:text-[11px]">
          <span className="size-1.5 shrink-0 rounded-full bg-emerald-400/80" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      {children}
    </div>
  )
}

/** Skeleton text line. */
export function Bar({ className }: { className?: string }) {
  return <span className={cn('block h-1.5 rounded-full bg-muted/30', className)} />
}

/** Small status row: icon, label, status word. */
export function StatusRow({
  icon,
  label,
  status,
  tone = 'ok',
}: {
  icon: ReactNode
  label: string
  status: string
  tone?: 'ok' | 'info'
}) {
  return (
    <div className="@container">
      <div className="flex items-center gap-2 rounded-lg bg-surface px-2 py-1.5 sm:px-2.5 sm:py-2">
      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-accent/15 text-highlight sm:size-6">
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-[9px] font-medium text-ink/90 sm:text-[11px]">{label}</span>
      <span
        className={cn(
          'inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-semibold sm:text-[10px]',
          tone === 'ok' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-accent/15 text-highlight',
        )}
      >
        <span className={cn('size-1 rounded-full', tone === 'ok' ? 'bg-emerald-300' : 'bg-highlight')} />
        {/* When the row is narrow the dot alone carries the status, so labels don't truncate. */}
        <span className="hidden @min-[200px]:inline">{status}</span>
      </span>
      </div>
    </div>
  )
}
