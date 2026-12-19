import { Globe, MapPin, Navigation, Phone, Search, UtensilsCrossed } from 'lucide-react'

/**
 * Illustrates the problem we started with: two local results side by side —
 * one with little information, one with a professional presence.
 * All names are generic; this is an illustration, not real data.
 */
export function StoryVisual() {
  return (
    <figure className="relative">
      <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-accent/10 blur-3xl" />
      <div
        role="img"
        aria-label="Illustration of a local search for a cafe. One result shows only a name with no website or details; the other shows a full profile with website, directions and call options."
        className="relative overflow-hidden rounded-3xl border border-line bg-card p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:p-7"
      >
        <div aria-hidden="true">
          <div className="flex items-center gap-2.5 rounded-full border border-line bg-night px-4 py-2.5 text-sm text-muted">
            <Search className="size-4 text-highlight" />
            <span className="truncate">cafe near me</span>
          </div>

          {/* Weak result */}
          <div className="mt-5 rounded-2xl border border-line/70 bg-surface/50 p-4 opacity-60">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-line/60 text-muted">
                <UtensilsCrossed className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-ink/80">A Local Cafe</p>
                <p className="mt-0.5 text-xs text-muted">No website · Hours not listed</p>
                <div className="mt-3 flex gap-2">
                  <span className="h-1.5 w-16 rounded-full bg-muted/25" />
                  <span className="h-1.5 w-10 rounded-full bg-muted/25" />
                </div>
              </div>
            </div>
          </div>

          {/* Strong result */}
          <div className="relative mt-3 rounded-2xl border border-accent/60 bg-elevated p-4 shadow-[0_20px_50px_-25px_rgba(59,130,246,0.7)]">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-highlight to-accent text-white">
                <UtensilsCrossed className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-ink">A Cafe With a Strong Presence</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                  <MapPin className="size-3" /> Greater Noida · Open today · Menu online
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { I: Globe, l: 'Website' },
                { I: Navigation, l: 'Directions' },
                { I: Phone, l: 'Call' },
              ].map(({ I, l }, i) => (
                <span
                  key={l}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-medium ${
                    i === 0 ? 'bg-accent text-white' : 'bg-surface text-muted'
                  }`}
                >
                  <I className="size-3.5" />
                  {l}
                </span>
              ))}
            </div>
            {/* mini website preview */}
            <div className="mt-3 flex gap-2.5 rounded-xl border border-line bg-night/60 p-2.5">
              <span className="h-12 w-16 shrink-0 rounded-md bg-gradient-to-br from-accent/70 to-highlight/40" />
              <div className="flex-1 space-y-1.5 pt-1">
                <span className="block h-1.5 w-4/5 rounded-full bg-ink/70" />
                <span className="block h-1.5 w-full rounded-full bg-muted/30" />
                <span className="block h-1.5 w-3/5 rounded-full bg-muted/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        Which business would you visit? <span className="text-ink/80">That first impression is why we exist.</span>
      </figcaption>
    </figure>
  )
}
