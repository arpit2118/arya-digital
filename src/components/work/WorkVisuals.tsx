import { Check, MousePointer2, Type } from 'lucide-react'
import { workProjects, type ProjectSlug } from '../../data/work'
import { cn } from '../../lib/cn'
import { Layer, VisualFrame } from '../services/visuals/primitives'
import { Browser, Phone, Screen } from './Screen'
import { DESKTOP_W, MOBILE_W, projectScreens } from './screens'

const bySlug = (slug: ProjectSlug) => workProjects.find((p) => p.slug === slug)!

function MiniBrowser({ slug, view = 720, className }: { slug: ProjectSlug; view?: number; className?: string }) {
  const { Desktop } = projectScreens[slug]
  return (
    <Browser domain={bySlug(slug).domain} className={className}>
      <Screen width={DESKTOP_W} view={view}>
        <Desktop />
      </Screen>
    </Browser>
  )
}

function MiniPhone({ slug, className }: { slug: ProjectSlug; className?: string }) {
  const { Mobile } = projectScreens[slug]
  return (
    <Phone className={className}>
      <Screen width={MOBILE_W} view={844}>
        <Mobile />
      </Screen>
    </Phone>
  )
}

/** Hero: overlapping browser windows from several concepts, a phone and geometric shapes. */
export function WorkHeroVisual() {
  return (
    <VisualFrame
      label="Collage of ARYA DIGITAL website concepts: a soft ivory beauty salon site, a bold dark gym site and a clean blue clinic site in overlapping browser windows, with a restaurant site on a mobile phone."
      className="aspect-[1/0.92] max-w-[640px]"
    >
      {/* geometric shapes */}
      <div className="absolute top-[4%] right-[4%] size-[38%] rounded-full border border-highlight/20 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div className="absolute bottom-[6%] left-[-2%] size-[22%] rotate-12 rounded-3xl border border-dashed border-highlight/25" />
      <div className="animate-float-slow absolute top-[46%] left-[-3%] size-[9%] rotate-45 rounded-lg bg-linear-to-br from-accent to-highlight opacity-80 shadow-[0_0_40px_rgba(59,130,246,0.6)]" />
      <div className="animate-float absolute top-[2%] left-[44%] size-[5%] rounded-full bg-highlight/70 blur-[1px]" />

      <Layer onMount delay={0.2} className="top-0 left-[2%] w-[60%]">
        <MiniBrowser slug="aura-skin-beauty" />
      </Layer>
      <Layer onMount from="right" delay={0.4} className="top-[17%] right-0 w-[64%]">
        <MiniBrowser slug="ironcore-fitness" />
      </Layer>
      <Layer onMount delay={0.6} className="bottom-[3%] left-[8%] w-[58%]">
        <MiniBrowser slug="medicare-clinic" view={660} />
      </Layer>
      <Layer onMount from="right" delay={0.85} className="right-[5%] bottom-0 w-[22%]">
        <div className="animate-float-slow">
          <MiniPhone slug="the-urban-plate" />
        </div>
      </Layer>
      <Layer onMount from="left" delay={1.05} className="bottom-[30%] left-[-1%] hidden sm:block">
        <span className="flex items-center gap-2 rounded-full border border-line bg-elevated/95 py-1.5 pr-3.5 pl-1.5 text-[11px] font-semibold text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
          <span className="flex size-6 items-center justify-center rounded-full bg-accent text-white">
            <MousePointer2 className="size-3" />
          </span>
          Designed for every screen
        </span>
      </Layer>
    </VisualFrame>
  )
}

const swatches = workProjects[0].palette

/** Intro: a design-board composition — palette, type, components and a live mobile screen. */
export function DesignBoardVisual() {
  return (
    <VisualFrame
      label="Design board illustration showing a colour palette, a typography specimen, interface components and a finished real estate website on a mobile phone."
      className="aspect-[1/1.32] max-w-[600px] min-[480px]:aspect-[1/1.05] sm:aspect-[1/0.95]"
    >
      {/* Palette */}
      <Layer delay={0.05} className="top-0 left-0 w-[58%]">
        <div className="rounded-2xl border border-line bg-card p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:p-5">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase sm:text-[11px]">Colour palette</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {swatches.map((s) => (
              <div key={s.hex}>
                <span className="block aspect-square rounded-lg border border-white/10" style={{ background: s.hex }} />
                <p className="mt-1.5 truncate font-mono text-[8px] text-muted sm:text-[10px]">{s.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </Layer>
      {/* Typography */}
      <Layer delay={0.2} className="top-[29%] left-[4%] w-[52%] sm:top-[30%] sm:w-[50%]">
        <div className="rounded-2xl border border-line bg-elevated p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-muted uppercase sm:text-[11px]">
            <Type className="size-3 text-highlight" /> Typography
          </p>
          <p className="mt-2 font-display text-[40px] leading-none font-extrabold text-ink sm:text-[56px]">Aa</p>
          <div className="mt-3 space-y-1.5">
            <span className="block h-2.5 w-11/12 rounded-full bg-ink/85" />
            <span className="block h-1.5 w-full rounded-full bg-muted/35" />
            <span className="block h-1.5 w-3/4 rounded-full bg-muted/35" />
          </div>
        </div>
      </Layer>
      {/* Components */}
      <Layer delay={0.35} from="left" className="bottom-[2%] left-0 w-[56%]">
        <div className="rounded-2xl border border-line bg-card p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:p-5">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase sm:text-[11px]">Components</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-accent px-3 py-1.5 text-[9px] font-semibold text-white sm:text-[11px]">Enquire Now</span>
            <span className="rounded-full border border-line px-3 py-1.5 text-[9px] font-semibold text-ink sm:text-[11px]">Learn more</span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg border border-line bg-night px-3 py-2 text-[9px] text-muted sm:text-[11px]">
            Phone number
            <span className={cn('flex size-4 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300')}>
              <Check className="size-2.5" strokeWidth={3} />
            </span>
          </div>
        </div>
      </Layer>
      {/* Final screen */}
      <Layer delay={0.25} from="right" className="top-[6%] right-[2%] w-[38%]">
        <div className="animate-float-slow">
          <MiniPhone slug="prime-estates" />
        </div>
      </Layer>
      {/* connector */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
        <path d="M54 48 C 62 48, 60 30, 64 30" stroke="#60A5FA" strokeOpacity="0.5" strokeWidth="0.4" strokeDasharray="1.5 1.5" fill="none" />
      </svg>
    </VisualFrame>
  )
}
