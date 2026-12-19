import { useEffect } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { MapPin, Navigation, Phone, Search, Globe } from 'lucide-react'
import { ease } from '../../lib/motion'

/**
 * Hero illustration: a browser with a live-looking website, a phone showing the
 * same site, a Google Business Profile card and a local-search card.
 * Pure DOM/CSS — no images to download.
 */
export function HeroVisual() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-5, 5])
  const rotX = useTransform(sy, [-1, 1], [4, -4])
  const fx = useTransform(sx, [-1, 1], [-14, 14])
  const fy = useTransform(sy, [-1, 1], [-10, 10])
  const rx = useTransform(fx, (v) => -v * 0.8)
  const ry = useTransform(fy, (v) => -v * 0.8)

  useEffect(() => {
    if (reduce) return
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, mx, my])

  return (
    <div
      className="relative mx-auto aspect-[1/0.92] w-full max-w-[600px] [perspective:1400px] sm:aspect-[1/0.85]"
      role="img"
      aria-label="Illustration of a modern business website shown on a desktop browser and a mobile phone, alongside a Google Business Profile card and a local search result."
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[90px]"
      />

      {/* Browser */}
      <m.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease, delay: 0.3 }}
        style={{ rotateX: rotX, rotateY: rotY }}
        className="absolute top-[6%] right-0 left-[4%] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(96,165,250,0.07)] sm:left-[6%]"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3.5 py-2.5 sm:px-4 sm:py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg bg-night px-3 py-1 text-[10px] text-muted sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-emerald-400/80" />
            yourbusiness.in
          </div>
        </div>
        <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="size-4 rounded-md bg-gradient-to-br from-highlight to-accent sm:size-5" />
              <span className="h-2 w-14 rounded-full bg-ink/80 sm:w-16" />
            </div>
            <div className="hidden gap-3 min-[420px]:flex">
              <span className="h-1.5 w-8 rounded-full bg-line" />
              <span className="h-1.5 w-8 rounded-full bg-line" />
              <span className="h-1.5 w-8 rounded-full bg-line" />
            </div>
            <span className="h-5 w-14 rounded-full bg-accent sm:h-6 sm:w-16" />
          </div>
          <div className="grid grid-cols-[1.1fr_1fr] items-center gap-4 rounded-xl border border-line bg-gradient-to-br from-elevated to-surface p-4 sm:p-5">
            <div className="space-y-2">
              <span className="block h-1.5 w-12 rounded-full bg-highlight/70" />
              <span className="block h-3 w-full rounded-full bg-ink/90 sm:h-3.5" />
              <span className="block h-3 w-4/5 rounded-full bg-ink/90 sm:h-3.5" />
              <span className="block h-1.5 w-full rounded-full bg-muted/40" />
              <span className="block h-1.5 w-3/4 rounded-full bg-muted/40" />
              <div className="flex gap-2 pt-1.5">
                <span className="h-5 w-16 rounded-full bg-accent sm:h-6" />
                <span className="h-5 w-12 rounded-full border border-line sm:h-6" />
              </div>
            </div>
            {/* abstract "photo" */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-[#0d1530]">
              <div className="absolute -right-4 -bottom-6 size-[85%] rounded-full bg-gradient-to-tr from-accent to-highlight opacity-80 blur-[2px]" />
              <div className="absolute top-3 left-3 size-[38%] rounded-xl border border-white/20 bg-white/10 backdrop-blur" />
              <div className="absolute right-3 bottom-3 h-2 w-1/2 rounded-full bg-white/40" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line bg-surface p-2.5 sm:p-3">
                <span className="block size-4 rounded-md bg-accent/25 sm:size-5" />
                <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-ink/60" />
                <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-muted/30" />
              </div>
            ))}
          </div>
        </div>
      </m.div>

      {/* Phone */}
      <m.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.55 }}
        style={{ x: fx, y: fy }}
        className="absolute bottom-0 left-0 w-[30%] max-w-[170px]"
        aria-hidden="true"
      >
        <div className="animate-float-slow">
          <div className="rounded-[1.6rem] border border-line bg-[#0b111f] p-1.5 shadow-[0_40px_70px_-25px_rgba(0,0,0,0.9)]">
            <div className="overflow-hidden rounded-[1.25rem] bg-card">
              <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-line" />
              <div className="space-y-2 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="size-3 rounded bg-gradient-to-br from-highlight to-accent" />
                  <span className="h-1 w-5 rounded-full bg-muted/50" />
                </div>
                <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-accent/80 to-highlight/50" />
                <span className="block h-2 w-full rounded-full bg-ink/85" />
                <span className="block h-2 w-3/4 rounded-full bg-ink/85" />
                <span className="block h-1 w-full rounded-full bg-muted/35" />
                <span className="block h-4 w-full rounded-full bg-accent" />
                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                  <span className="h-8 rounded-md bg-surface" />
                  <span className="h-8 rounded-md bg-surface" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </m.div>

      {/* Google Business Profile card */}
      <m.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.8 }}
        style={{ x: rx, y: ry }}
        className="absolute right-[-2%] bottom-[4%] w-[52%] max-w-[270px] sm:right-[-4%]"
        aria-hidden="true"
      >
        <div className="animate-float rounded-2xl border border-line bg-elevated/95 p-3.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)] backdrop-blur sm:p-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent/15 text-highlight sm:size-9">
              <MapPin className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-ink sm:text-[13px]">Your Business</p>
              <p className="truncate text-[10px] text-muted sm:text-[11px]">Greater Noida · Open today</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[
              { I: Navigation, l: 'Directions' },
              { I: Phone, l: 'Call' },
              { I: Globe, l: 'Website' },
            ].map(({ I, l }, i) => (
              <span
                key={l}
                className={`flex flex-col items-center gap-1 rounded-lg py-1.5 text-[9px] sm:text-[10px] ${
                  i === 2 ? 'bg-accent text-white' : 'bg-surface text-muted'
                }`}
              >
                <I className="size-3.5" />
                {l}
              </span>
            ))}
          </div>
        </div>
      </m.div>

      {/* Local search card */}
      <m.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 1 }}
        style={{ x: fx, y: fy }}
        className="absolute top-0 left-[-2%] hidden w-[50%] max-w-[250px] sm:block sm:left-[-4%]"
        aria-hidden="true"
      >
        <div className="animate-float-slow rounded-2xl border border-line bg-elevated/95 p-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)] backdrop-blur [animation-delay:1.5s]">
          <div className="flex items-center gap-2 rounded-full bg-night px-3 py-1.5 text-[10px] text-muted sm:text-[11px]">
            <Search className="size-3.5 text-highlight" />
            <span className="truncate">coaching institute near me</span>
          </div>
          <div className="mt-2.5 space-y-1.5 px-1">
            <span className="block h-1.5 w-3/4 rounded-full bg-highlight/80" />
            <span className="block h-1.5 w-full rounded-full bg-muted/30" />
            <span className="block h-1.5 w-2/3 rounded-full bg-muted/30" />
          </div>
        </div>
      </m.div>
    </div>
  )
}
