import { m } from 'motion/react'
import { Code2, Sparkles } from 'lucide-react'
import { ease } from '../../lib/motion'

const layer = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
})

function LayerTag({ n, label }: { n: string; label: string }) {
  return (
    <span className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-night px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted sm:text-[11px]">
      <span className="text-highlight">{n}</span>
      {label}
    </span>
  )
}

/**
 * "How a website comes together": wireframe → design system → live site,
 * stacked as layers. Pure DOM/CSS — no images.
 */
export function AboutHeroVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of three stacked layers showing how a website is built: a strategy wireframe, a design system with colours and typography, and the finished live website."
      className="relative mx-auto aspect-[1/0.95] w-full max-w-[580px]"
    >
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-accent/20 blur-[90px]" />
      {/* geometric rings */}
      <div
        aria-hidden="true"
        className="absolute top-[4%] right-[2%] size-[38%] rounded-full border border-highlight/15 [mask-image:linear-gradient(to_bottom,#000,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[11%] right-[9%] size-[24%] rounded-full border border-dashed border-highlight/20"
      />

      {/* Layer 1 — wireframe */}
      <m.div
        {...layer(0.2)}
        aria-hidden="true"
        className="absolute top-[3%] left-0 w-[68%] rounded-2xl border border-dashed border-line bg-surface/70 p-4 backdrop-blur sm:p-5"
      >
        <LayerTag n="01" label="Strategy" />
        <div className="space-y-2.5 pt-2">
          <div className="flex justify-between">
            <span className="h-2 w-12 rounded border border-dashed border-muted/40" />
            <span className="h-2 w-20 rounded border border-dashed border-muted/40" />
          </div>
          <div className="h-14 rounded-lg border border-dashed border-muted/40 sm:h-16" />
          <div className="grid grid-cols-3 gap-2">
            <span className="h-8 rounded-md border border-dashed border-muted/40" />
            <span className="h-8 rounded-md border border-dashed border-muted/40" />
            <span className="h-8 rounded-md border border-dashed border-muted/40" />
          </div>
        </div>
      </m.div>

      {/* Layer 2 — design system */}
      <m.div
        {...layer(0.4)}
        aria-hidden="true"
        className="absolute top-[27%] left-[14%] w-[66%] rounded-2xl border border-line bg-card/95 p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:p-5"
      >
        <LayerTag n="02" label="Design" />
        <div className="flex items-center gap-4 pt-2">
          <span className="font-display text-4xl leading-none font-extrabold text-ink sm:text-5xl">Aa</span>
          <div className="flex-1 space-y-2">
            <span className="block h-2 w-full rounded-full bg-ink/80" />
            <span className="block h-1.5 w-3/4 rounded-full bg-muted/40" />
            <span className="block h-1.5 w-1/2 rounded-full bg-muted/40" />
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {['#090D18', '#151D30', '#263247', '#3B82F6', '#60A5FA', '#F8FAFC'].map((c) => (
            <span key={c} className="h-6 flex-1 rounded-md border border-white/10" style={{ background: c }} />
          ))}
        </div>
      </m.div>

      {/* Layer 3 — live website */}
      <m.div
        {...layer(0.6)}
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-[66%] overflow-hidden rounded-2xl border border-highlight/30 bg-card shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95),0_0_40px_-10px_rgba(59,130,246,0.45)]"
      >
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="ml-2 flex items-center gap-1.5 rounded-md bg-night px-2 py-0.5 text-[9px] text-muted sm:text-[10px]">
            <span className="size-1.5 rounded-full bg-emerald-400/80" />
            Live
          </span>
        </div>
        <div className="space-y-2.5 p-3.5 sm:p-4">
          <div className="relative h-16 overflow-hidden rounded-lg bg-gradient-to-br from-elevated to-surface p-3 sm:h-20">
            <div className="absolute -right-6 -bottom-8 size-24 rounded-full bg-gradient-to-tr from-accent to-highlight opacity-80" />
            <span className="relative block h-2 w-2/3 rounded-full bg-ink/90" />
            <span className="relative mt-1.5 block h-2 w-1/2 rounded-full bg-ink/90" />
            <span className="relative mt-2.5 block h-4 w-14 rounded-full bg-accent" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <span className="h-9 rounded-md bg-surface" />
            <span className="h-9 rounded-md bg-surface" />
          </div>
        </div>
      </m.div>

      {/* Floating chips */}
      <m.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.9 }}
        aria-hidden="true"
        className="absolute top-[20%] right-[1%] hidden sm:block"
      >
        <div className="animate-float flex items-center gap-2 rounded-xl border border-line bg-elevated/95 px-3 py-2 font-mono text-[11px] text-highlight shadow-lg">
          <Code2 className="size-3.5" />
          {'<Responsive />'}
        </div>
      </m.div>
      <m.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease, delay: 1.05 }}
        aria-hidden="true"
        className="absolute bottom-[14%] left-[2%] hidden sm:block"
      >
        <div className="animate-float-slow flex items-center gap-2 rounded-xl border border-line bg-elevated/95 px-3 py-2 text-[11px] font-medium text-ink shadow-lg [animation-delay:1s]">
          <span className="inline-flex size-6 items-center justify-center rounded-lg bg-accent/20 text-highlight">
            <Sparkles className="size-3.5" />
          </span>
          Idea → Live website
        </div>
      </m.div>
    </div>
  )
}
