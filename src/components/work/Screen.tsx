import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ScreenProps {
  /** Width the screen is designed at, in CSS px (e.g. 1200 desktop, 390 mobile). */
  width: number
  /** Visible window height at design size. Omit to show the full page. */
  view?: number
  /** Scroll through the whole page when the surrounding `.group` is hovered or focused. */
  scrollOnHover?: boolean
  className?: string
  children: ReactNode
}

/**
 * Renders a website screen at real design size and scales it to fit its
 * container, so previews stay pixel-consistent at every viewport width.
 * The page height is measured, so hover-scroll travel is always exact.
 */
export function Screen({ width, view, scrollOnHover, className, children }: ScreenProps) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [height, setHeight] = useState(view ?? 0)

  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const update = () => {
      setScale(o.clientWidth / width)
      setHeight(i.offsetHeight)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [width])

  const visible = view ?? height
  const travel = Math.max(0, height - visible)
  const style = {
    '--s': scale,
    '--travel': `${-travel}px`,
    width,
  } as CSSProperties

  return (
    <div
      ref={outer}
      // Mockup copy is illustrative — keep it out of search result snippets.
      data-nosnippet=""
      className={cn('relative w-full overflow-hidden [text-wrap:balance]', className)}
      style={{ aspectRatio: visible ? `${width} / ${visible}` : undefined }}
    >
      <div
        ref={inner}
        style={style}
        className={cn(
          'absolute top-0 left-0 origin-top-left [transform:scale(var(--s))]',
          scrollOnHover &&
            travel > 0 &&
            'transition-transform duration-[4000ms] ease-in-out motion-safe:group-hover:[transform:scale(var(--s))_translateY(var(--travel))] motion-safe:group-focus-within:[transform:scale(var(--s))_translateY(var(--travel))]',
        )}
      >
        {children}
      </div>
    </div>
  )
}

/** Desktop browser chrome around a screen. */
export function Browser({
  domain,
  className,
  children,
}: {
  domain: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-white/10 bg-[#0b0f1a] shadow-[0_40px_90px_-35px_rgba(0,0,0,0.95)] sm:rounded-2xl',
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="size-2 rounded-full bg-[#ff5f57]/80 sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#febc2e]/80 sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#28c840]/80 sm:size-2.5" />
        <span className="ml-2 min-w-0 truncate rounded-md bg-white/5 px-2.5 py-0.5 text-[9px] text-white/55 sm:ml-3 sm:text-[11px]">
          {domain}
        </span>
      </div>
      {children}
    </div>
  )
}

/** Phone chrome around a mobile screen. */
export function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'rounded-[14%/7%] border border-white/15 bg-[#05070d] p-[3.5%] shadow-[0_40px_80px_-25px_rgba(0,0,0,0.95)]',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[11%/5.2%]">
        <span className="absolute top-[1.2%] left-1/2 z-10 h-[2.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  )
}
