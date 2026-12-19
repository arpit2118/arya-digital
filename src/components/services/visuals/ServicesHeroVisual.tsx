import { Code2, FileText, Gauge, Globe, MapPin, Navigation, Phone, Search, ShieldCheck, Smartphone, Wrench } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { Bar, BrowserFrame, Layer, StatusRow, VisualFrame, floatCard } from './primitives'

const rail = [Code2, MapPin, Search, Wrench]

/**
 * Hero composition showing the four services together: a website, a local
 * business listing, a local search and a website-care checklist.
 */
export function ServicesHeroVisual() {
  return (
    <VisualFrame
      label="Illustration of ARYA DIGITAL's four services: a business website in a browser, a local business listing card, a local search result and a website maintenance checklist."
      className="aspect-[1/0.98] max-w-[600px] sm:aspect-[1/0.88]"
    >
      {/* orbit rings */}
      <div className="absolute top-[2%] right-[8%] size-[42%] rounded-full border border-highlight/15 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div className="absolute top-[10%] right-[16%] size-[26%] rounded-full border border-dashed border-highlight/20" />

      {/* Website */}
      <Layer onMount delay={0.25} className="top-[13%] right-[3%] left-[11%]">
        <BrowserFrame url="yourbusiness.in">
          <div className="space-y-3 p-3.5 sm:space-y-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-4 rounded-md bg-linear-to-br from-highlight to-accent" />
                <span className="h-2 w-12 rounded-full bg-ink/80" />
              </div>
              <div className="hidden gap-2.5 min-[420px]:flex">
                <span className="h-1.5 w-7 rounded-full bg-line" />
                <span className="h-1.5 w-7 rounded-full bg-line" />
                <span className="h-1.5 w-7 rounded-full bg-line" />
              </div>
              <span className="h-5 w-12 rounded-full bg-accent" />
            </div>
            <div className="rounded-xl border border-line bg-linear-to-br from-elevated to-surface p-3.5 sm:p-5">
              <span className="block h-1.5 w-12 rounded-full bg-highlight/70" />
              <span className="mt-2.5 block h-2.5 w-11/12 rounded-full bg-ink/90 sm:h-3" />
              <span className="mt-2 block h-2.5 w-3/5 rounded-full bg-ink/90 sm:h-3" />
              <Bar className="mt-3 w-4/5" />
              <div className="mt-3.5 flex gap-2">
                <span className="h-5 w-16 rounded-full bg-accent" />
                <span className="h-5 w-12 rounded-full border border-line" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-line bg-surface p-2">
                  <span className="block size-4 rounded-md bg-accent/25" />
                  <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-ink/60" />
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>
      </Layer>

      {/* Service rail */}
      <Layer onMount from="left" delay={0.45} className="top-[24%] left-0">
        <div className={cn(floatCard, 'flex flex-col gap-1.5 p-1.5 sm:gap-2 sm:p-2')}>
          {rail.map((Icon, i) => (
            <span
              key={i}
              className={cn(
                'inline-flex size-7 items-center justify-center rounded-lg sm:size-9 sm:rounded-xl',
                i === 0 ? 'bg-accent text-white shadow-[0_8px_20px_-8px_rgba(59,130,246,0.9)]' : 'bg-surface text-highlight',
              )}
            >
              <Icon className="size-3.5 sm:size-4" strokeWidth={2} />
            </span>
          ))}
        </div>
      </Layer>

      {/* Local search */}
      <Layer onMount from="down" delay={0.7} className="top-0 right-0 w-[54%] max-w-[260px]">
        <div className={cn(floatCard, 'animate-float-slow p-2.5 sm:p-3')}>
          <div className="flex items-center gap-2 rounded-full bg-night px-2.5 py-1.5 text-[9px] text-muted sm:text-[11px]">
            <Search className="size-3 shrink-0 text-highlight sm:size-3.5" />
            <span className="truncate">salon in greater noida</span>
          </div>
          <div className="mt-2 space-y-1.5 rounded-lg border border-accent/40 bg-accent/10 p-2">
            <p className="truncate text-[8px] text-highlight sm:text-[10px]">yourbusiness.in › services</p>
            <span className="block h-1.5 w-4/5 rounded-full bg-ink/80" />
            <Bar className="w-full" />
          </div>
        </div>
      </Layer>

      {/* Business listing */}
      <Layer onMount from="left" delay={0.9} className="bottom-[1%] left-[2%] w-[52%] max-w-[260px]">
        <div className={cn(floatCard, 'animate-float p-3 sm:p-4')}>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-highlight sm:size-9">
              <MapPin className="size-3.5 sm:size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold text-ink sm:text-[13px]">Your Business</p>
              <p className="truncate text-[8px] text-muted sm:text-[11px]">
                <span className="text-emerald-300">Open</span> · Greater Noida
              </p>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {[
              { I: Phone, l: 'Call' },
              { I: Navigation, l: 'Directions' },
              { I: Globe, l: 'Website' },
            ].map(({ I, l }, i) => (
              <span
                key={l}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg py-1.5 text-[7px] sm:text-[10px]',
                  i === 2 ? 'bg-accent text-white' : 'bg-surface text-muted',
                )}
              >
                <I className="size-3 sm:size-3.5" />
                {l}
              </span>
            ))}
          </div>
        </div>
      </Layer>

      {/* Website care */}
      <Layer onMount from="right" delay={1.1} className="right-0 bottom-[7%] w-[47%] max-w-[230px] sm:w-[42%]">
        <div className={cn(floatCard, 'animate-float-slow space-y-1.5 p-2.5 [animation-delay:1.2s] sm:p-3')}>
          <p className="px-0.5 pb-0.5 text-[9px] font-semibold tracking-wide text-muted uppercase sm:text-[10px]">
            Website care
          </p>
          <StatusRow icon={<Gauge className="size-3" />} label="Performance" status="Reviewed" />
          <StatusRow icon={<Smartphone className="size-3" />} label="Mobile" status="Responsive" />
          <StatusRow icon={<ShieldCheck className="size-3" />} label="Checks" status="Done" />
          <div className="hidden sm:block">
            <StatusRow icon={<FileText className="size-3" />} label="Content" status="Updated" />
          </div>
        </div>
      </Layer>
    </VisualFrame>
  )
}
