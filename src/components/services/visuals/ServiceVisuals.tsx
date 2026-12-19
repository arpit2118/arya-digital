import type { ReactNode } from 'react'
import {
  BookOpen,
  Camera,
  Check,
  Clock,
  FileText,
  Gauge,
  Globe,
  Link2,
  ListChecks,
  MapPin,
  MessageCircle,
  Monitor,
  Navigation,
  Phone,
  RefreshCw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Tag,
  Users,
  Wrench,
} from 'lucide-react'
import { cn } from '../../../lib/cn'
import { Bar, BrowserFrame, Layer, StatusRow, VisualFrame, floatCard } from './primitives'

function DeviceTag({ icon, label, className }: { icon: ReactNode; label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-night px-2.5 py-1 text-[9px] font-semibold tracking-wide text-muted sm:text-[11px]',
        className,
      )}
    >
      <span className="text-highlight">{icon}</span>
      {label}
    </span>
  )
}

function CheckItem({ label, done = true }: { label: string; done?: boolean }) {
  return (
    <li className="flex items-center gap-2 text-[9px] text-ink/90 sm:text-[11px]">
      <span
        className={cn(
          'inline-flex size-3.5 shrink-0 items-center justify-center rounded-full sm:size-4',
          done ? 'bg-accent text-white' : 'border border-dashed border-highlight/60',
        )}
      >
        {done && <Check className="size-2 sm:size-2.5" strokeWidth={3.5} />}
      </span>
      <span className={cn('truncate', !done && 'text-muted')}>{label}</span>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* 01 — Website design & development                                   */
/* ------------------------------------------------------------------ */

export function WebsiteVisual() {
  return (
    <VisualFrame
      label="Illustration of a responsive coaching institute website shown on a desktop browser and on a mobile phone, with an enquiry form and a WhatsApp button."
      className="aspect-[1/0.9] max-w-[620px] sm:aspect-[1/0.8]"
    >
      <Layer delay={0.1} className="top-[6%] right-[9%] left-0">
        <DeviceTag icon={<Monitor className="size-3" />} label="Desktop" className="absolute -top-3 left-4 z-10" />
        <BrowserFrame url="yourinstitute.in">
          <div className="p-3 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-4 items-center justify-center rounded-md bg-linear-to-br from-highlight to-accent sm:size-5">
                  <BookOpen className="size-2.5 text-night sm:size-3" strokeWidth={2.5} />
                </span>
                <span className="h-2 w-12 rounded-full bg-ink/80 sm:w-16" />
              </div>
              <div className="hidden gap-3 sm:flex">
                <span className="h-1.5 w-8 rounded-full bg-line" />
                <span className="h-1.5 w-8 rounded-full bg-line" />
                <span className="h-1.5 w-8 rounded-full bg-line" />
              </div>
              <span className="h-5 w-14 rounded-full bg-accent" />
            </div>
            <div className="mt-3 grid grid-cols-[1.2fr_1fr] items-center gap-3 rounded-xl border border-line bg-linear-to-br from-elevated to-surface p-3 sm:mt-4 sm:gap-4 sm:p-5">
              <div>
                <span className="inline-flex rounded-full bg-accent/15 px-2 py-0.5 text-[7px] font-semibold text-highlight sm:text-[9px]">
                  New batches
                </span>
                <span className="mt-2 block h-2.5 w-full rounded-full bg-ink/90 sm:h-3" />
                <span className="mt-1.5 block h-2.5 w-3/4 rounded-full bg-ink/90 sm:h-3" />
                <Bar className="mt-2.5 w-11/12" />
                <Bar className="mt-1.5 w-2/3" />
                <div className="mt-3 flex gap-1.5">
                  <span className="h-5 w-16 rounded-full bg-accent" />
                  <span className="h-5 w-11 rounded-full border border-line" />
                </div>
              </div>
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-lg bg-[#0d1530]">
                <div className="absolute -right-4 -bottom-6 size-[85%] rounded-full bg-linear-to-tr from-accent to-highlight opacity-80 blur-[2px]" />
                <div className="absolute top-2.5 left-2.5 flex size-[36%] items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur">
                  <Users className="size-1/2 text-white/80" />
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
              {['Courses', 'Faculty', 'Results'].map((t) => (
                <div key={t} className="rounded-lg border border-line bg-surface p-2 sm:p-3">
                  <span className="block size-4 rounded-md bg-accent/25 sm:size-5" />
                  <p className="mt-1.5 text-[8px] font-semibold text-ink/80 sm:text-[10px]">{t}</p>
                  <Bar className="mt-1 w-4/5" />
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>
      </Layer>

      {/* Phone */}
      <Layer delay={0.35} className="right-0 bottom-0 w-[31%] max-w-[180px]">
        <DeviceTag icon={<Smartphone className="size-3" />} label="Mobile" className="absolute -top-3 right-3 z-10" />
        <div className="animate-float-slow rounded-[1.5rem] border border-line bg-[#0b111f] p-1.5 shadow-[0_40px_70px_-25px_rgba(0,0,0,0.9)]">
          <div className="overflow-hidden rounded-[1.15rem] bg-card">
            <div className="mx-auto mt-1.5 h-1.5 w-9 rounded-full bg-line" />
            <div className="space-y-1.5 p-2 sm:space-y-2 sm:p-2.5">
              <div className="flex items-center justify-between">
                <span className="size-3 rounded bg-linear-to-br from-highlight to-accent" />
                <span className="h-1 w-4 rounded-full bg-muted/50" />
              </div>
              <div className="aspect-[4/3] rounded-lg bg-linear-to-br from-accent/80 to-highlight/50" />
              <span className="block h-1.5 w-full rounded-full bg-ink/85 sm:h-2" />
              <span className="block h-1.5 w-2/3 rounded-full bg-ink/85 sm:h-2" />
              <Bar className="h-1 w-full" />
              <span className="flex h-4 items-center justify-center rounded-full bg-accent text-[6px] font-semibold text-white sm:h-5 sm:text-[8px]">
                Enquire now
              </span>
              <span className="flex h-4 items-center justify-center gap-1 rounded-full border border-emerald-400/40 text-[6px] font-semibold text-emerald-300 sm:h-5 sm:text-[8px]">
                <MessageCircle className="size-2 sm:size-2.5" /> WhatsApp
              </span>
            </div>
          </div>
        </div>
      </Layer>

      {/* Enquiry form */}
      <Layer delay={0.55} from="left" className="bottom-[2%] left-[4%] w-[48%] max-w-[250px]">
        <div className={cn(floatCard, 'animate-float p-3 sm:p-4')}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold text-ink sm:text-[12px]">
            <Send className="size-3 text-highlight sm:size-3.5" /> Quick enquiry
          </p>
          <div className="mt-2.5 space-y-1.5">
            <span className="flex h-5 items-center rounded-md border border-line bg-night px-2 text-[8px] text-muted sm:h-6 sm:text-[10px]">
              Your name
            </span>
            <span className="flex h-5 items-center rounded-md border border-line bg-night px-2 text-[8px] text-muted sm:h-6 sm:text-[10px]">
              Phone number
            </span>
            <span className="flex h-5 items-center justify-center rounded-md bg-accent text-[8px] font-semibold text-white sm:h-6 sm:text-[10px]">
              Send enquiry
            </span>
          </div>
        </div>
      </Layer>
    </VisualFrame>
  )
}

/* ------------------------------------------------------------------ */
/* 02 — Google Business Profile                                        */
/* ------------------------------------------------------------------ */

export function BusinessProfileVisual() {
  return (
    <VisualFrame
      label="Illustration of a generic local business listing with business hours, contact actions and photos, next to a map pin and a profile optimisation checklist. It does not represent a real business."
      className="aspect-[1/1.02] max-w-[600px] sm:aspect-[1/0.85]"
    >
      {/* Map */}
      <Layer delay={0.05} className="top-0 right-0 h-[58%] w-[72%]">
        <div className="relative size-full overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="bg-grid absolute inset-0 opacity-40 [background-size:28px_28px]" />
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d="M-10 140 C 60 120, 110 160, 180 110 S 280 60, 320 80" stroke="#263247" strokeWidth="10" fill="none" />
            <path d="M-10 140 C 60 120, 110 160, 180 110 S 280 60, 320 80" stroke="#334155" strokeWidth="1.5" strokeDasharray="6 6" fill="none" />
            <path d="M190 -10 L 170 210" stroke="#263247" strokeWidth="7" fill="none" />
            <path d="M40 -10 L 120 210" stroke="#1b263b" strokeWidth="5" fill="none" />
          </svg>
          {/* pin */}
          <div className="absolute top-[38%] left-[62%] -translate-x-1/2 -translate-y-full">
            <span className="animate-pulse-soft absolute top-full left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 sm:size-20" />
            <span className="relative flex size-9 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_30px_rgba(59,130,246,0.8)] sm:size-11">
              <MapPin className="size-4 sm:size-5" />
            </span>
          </div>
          <span className="absolute top-[20%] left-[28%] size-2 rounded-full bg-highlight/40" />
          <span className="absolute top-[70%] left-[84%] size-2 rounded-full bg-highlight/40" />
        </div>
      </Layer>

      {/* Listing card */}
      <Layer delay={0.25} from="left" className="top-[16%] left-0 w-[64%] max-w-[340px]">
        <div className={cn(floatCard, 'overflow-hidden bg-card')}>
          <div className="grid h-14 grid-cols-[2fr_1fr_1fr] gap-0.5 sm:h-20">
            <div className="bg-linear-to-br from-accent/70 to-highlight/40" />
            <div className="bg-linear-to-br from-elevated to-accent/30" />
            <div className="flex items-center justify-center bg-elevated text-muted">
              <Camera className="size-3.5 sm:size-4" />
            </div>
          </div>
          <div className="p-3 sm:p-4">
            <p className="text-[11px] font-semibold text-ink sm:text-[14px]">Your Business Name</p>
            <p className="mt-0.5 text-[8px] text-muted sm:text-[11px]">Coaching institute · Greater Noida</p>
            <p className="mt-1 text-[8px] sm:text-[11px]">
              <span className="font-semibold text-emerald-300">Open</span>
              <span className="text-muted"> · Closes 8 pm</span>
            </p>
            <div className="mt-2.5 grid grid-cols-4 gap-1 sm:gap-1.5">
              {[
                { I: Phone, l: 'Call' },
                { I: Navigation, l: 'Directions' },
                { I: Globe, l: 'Website' },
                { I: Share2, l: 'Share' },
              ].map(({ I, l }, i) => (
                <span
                  key={l}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-lg py-1.5 text-[6.5px] sm:text-[9px]',
                    i === 0 ? 'bg-accent text-white' : 'bg-surface text-muted',
                  )}
                >
                  <I className="size-3 sm:size-3.5" />
                  {l}
                </span>
              ))}
            </div>
            <ul className="mt-2.5 space-y-1.5 border-t border-line pt-2.5 text-[8px] text-muted sm:text-[10px]">
              <li className="flex items-center gap-2">
                <MapPin className="size-3 shrink-0 text-highlight" /> Greater Noida, Uttar Pradesh
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-3 shrink-0 text-highlight" /> Mon–Sat · 9 am – 8 pm
              </li>
              <li className="hidden items-center gap-2 sm:flex">
                <Tag className="size-3 shrink-0 text-highlight" /> Courses · Test prep · Counselling
              </li>
            </ul>
          </div>
        </div>
      </Layer>

      {/* Checklist */}
      <Layer delay={0.5} from="right" className="right-0 bottom-0 w-[46%] max-w-[230px]">
        <div className={cn(floatCard, 'animate-float-slow p-3 sm:p-4')}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold text-ink sm:text-[12px]">
            <ListChecks className="size-3.5 text-highlight" /> Profile checklist
          </p>
          <ul className="mt-2.5 space-y-1.5 sm:space-y-2">
            <CheckItem label="Business information" />
            <CheckItem label="Categories" />
            <CheckItem label="Description" />
            <CheckItem label="Hours & contact" />
            <CheckItem label="Photos & updates" done={false} />
          </ul>
        </div>
      </Layer>
    </VisualFrame>
  )
}

/* ------------------------------------------------------------------ */
/* 03 — Local SEO                                                       */
/* ------------------------------------------------------------------ */

export function LocalSeoVisual() {
  return (
    <VisualFrame
      label="Illustration of a local search: a search bar, a highlighted website result, a map with location pins, local keyword tags and an on-page SEO checklist."
      className="aspect-[1/0.98] max-w-[600px] sm:aspect-[1/0.85]"
    >
      {/* Keyword chips */}
      <Layer delay={0.05} from="down" className="top-0 right-0 left-[18%] flex flex-wrap justify-end gap-1.5 sm:gap-2">
        {['near me', 'Greater Noida', 'Dadri', 'Noida', 'Delhi NCR'].map((k, i) => (
          <span
            key={k}
            className={cn(
              'rounded-full border px-2 py-0.5 text-[8px] font-medium sm:px-2.5 sm:py-1 sm:text-[11px]',
              i === 1 ? 'border-accent/60 bg-accent/15 text-highlight' : 'border-line bg-surface text-muted',
              i > 2 && 'hidden sm:inline-flex',
            )}
          >
            {k}
          </span>
        ))}
      </Layer>

      {/* Search panel */}
      <Layer delay={0.2} className="top-[12%] right-[5%] left-0">
        <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)]">
          <div className="border-b border-line bg-surface p-2.5 sm:p-3.5">
            <div className="flex items-center gap-2 rounded-full border border-line bg-night px-3 py-1.5 text-[9px] text-ink/90 sm:py-2 sm:text-[12px]">
              <Search className="size-3 shrink-0 text-highlight sm:size-3.5" />
              <span className="truncate">clinic in greater noida</span>
            </div>
          </div>
          <div className="grid grid-cols-[1.4fr_1fr] gap-2.5 p-2.5 sm:gap-3.5 sm:p-3.5">
            <div className="space-y-2">
              <div className="rounded-lg border border-accent/50 bg-accent/10 p-2 shadow-[0_0_24px_-10px_rgba(59,130,246,0.8)] sm:p-2.5">
                <p className="truncate text-[7px] text-highlight sm:text-[10px]">yourclinic.in › greater-noida</p>
                <p className="mt-0.5 truncate text-[9px] font-semibold text-ink sm:text-[12px]">Your Clinic · Greater Noida</p>
                <Bar className="mt-1.5 w-full" />
                <Bar className="mt-1 w-3/4" />
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="rounded-lg border border-line bg-surface p-2 sm:p-2.5">
                  <Bar className="w-1/2 bg-muted/25" />
                  <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-ink/40" />
                  <Bar className="mt-1.5 w-full bg-muted/20" />
                </div>
              ))}
            </div>
            <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
              <div className="bg-grid absolute inset-0 opacity-50 [background-size:18px_18px]" />
              <svg viewBox="0 0 100 140" preserveAspectRatio="none" className="absolute inset-0 size-full">
                <path d="M-5 90 C 30 80, 50 110, 105 70" stroke="#263247" strokeWidth="6" fill="none" />
                <path d="M60 -5 L 45 145" stroke="#1b263b" strokeWidth="4" fill="none" />
              </svg>
              <span className="absolute top-[22%] left-[22%] size-2 rounded-full bg-highlight/40" />
              <span className="absolute top-[72%] left-[70%] size-2 rounded-full bg-highlight/40" />
              <span className="absolute top-[48%] left-1/2 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_24px_rgba(59,130,246,0.9)] sm:size-8">
                <MapPin className="size-3 sm:size-4" />
              </span>
              <span className="animate-pulse-soft absolute top-[48%] left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-highlight/40 sm:size-20" />
            </div>
          </div>
        </div>
      </Layer>

      {/* On-page checklist */}
      <Layer delay={0.45} from="right" className="right-0 bottom-0 w-[50%] max-w-[250px]">
        <div className={cn(floatCard, 'animate-float-slow p-3 sm:p-4')}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold text-ink sm:text-[12px]">
            <FileText className="size-3.5 text-highlight" /> On-page foundations
          </p>
          <ul className="mt-2.5 space-y-1.5 sm:space-y-2">
            <CheckItem label="Title & meta description" />
            <CheckItem label="Heading structure" />
            <CheckItem label="Location-based content" />
            <CheckItem label="Image alt text" />
            <CheckItem label="Internal links" done={false} />
          </ul>
        </div>
      </Layer>

      {/* Big pin */}
      <Layer delay={0.6} from="left" className="bottom-[6%] left-[6%]">
        <div className="animate-float flex items-center gap-2.5 rounded-full border border-line bg-elevated/95 py-1.5 pr-3.5 pl-1.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:pr-4">
          <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent text-white sm:size-9">
            <Navigation className="size-3.5 sm:size-4" />
          </span>
          <span className="text-[9px] font-semibold text-ink sm:text-[12px]">Local relevance</span>
        </div>
      </Layer>
    </VisualFrame>
  )
}

/* ------------------------------------------------------------------ */
/* 04 — Website maintenance                                             */
/* ------------------------------------------------------------------ */

export function MaintenanceVisual() {
  const tiles = [
    { I: FileText, l: 'Content', s: 'Up to date' },
    { I: Link2, l: 'Links', s: 'Checked' },
    { I: Gauge, l: 'Performance', s: 'Reviewed' },
    { I: ShieldCheck, l: 'Security', s: 'Checked' },
  ]
  return (
    <VisualFrame
      label="Illustration of a website maintenance dashboard showing site status, content, link, performance and security check indicators, a pending update and a list of recent maintenance tasks."
      className="aspect-[1/1.4] max-w-[600px] min-[480px]:aspect-[1/1.12] sm:aspect-[1/1.02]"
    >
      <Layer delay={0.1} className="top-[4%] right-[8%] left-0">
        <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between border-b border-line bg-surface px-3 py-2.5 sm:px-5 sm:py-3.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-6 items-center justify-center rounded-lg bg-accent/15 text-highlight sm:size-8">
                <Wrench className="size-3 sm:size-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold text-ink sm:text-[13px]">Website care</p>
                <p className="text-[8px] text-muted sm:text-[10px]">yourbusiness.in</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-1 text-[8px] font-semibold text-emerald-300 sm:text-[11px]">
              <span className="animate-pulse-soft size-1.5 rounded-full bg-emerald-300" /> Online
            </span>
          </div>
          <div className="p-3 sm:p-5">
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {tiles.map(({ I, l, s }) => (
                <div key={l} className="rounded-xl border border-line bg-surface p-2.5 sm:p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-6 items-center justify-center rounded-lg bg-accent/15 text-highlight sm:size-8">
                      <I className="size-3 sm:size-4" />
                    </span>
                    <span className="inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 sm:size-5">
                      <Check className="size-2.5 sm:size-3" strokeWidth={3} />
                    </span>
                  </div>
                  <p className="mt-2 text-[9px] font-semibold text-ink sm:text-[12px]">{l}</p>
                  <p className="text-[8px] text-muted sm:text-[10px]">{s}</p>
                </div>
              ))}
            </div>
            {/* Abstract trend — intentionally unlabelled, no fabricated figures */}
            <div className="mt-3 rounded-xl border border-line bg-surface p-2.5 sm:mt-4 sm:p-3.5">
              <p className="text-[8px] font-semibold tracking-wide text-muted uppercase sm:text-[10px]">Routine checks</p>
              <svg viewBox="0 0 300 60" className="mt-2 h-8 w-full sm:h-12" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="care-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#3B82F6" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 42 C 30 40, 45 30, 75 32 S 120 22, 150 26 S 200 14, 225 18 S 270 10, 300 12 L 300 60 L 0 60 Z"
                  fill="url(#care-fill)"
                />
                <path
                  d="M0 42 C 30 40, 45 30, 75 32 S 120 22, 150 26 S 200 14, 225 18 S 270 10, 300 12"
                  stroke="#60A5FA"
                  strokeWidth="2"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </div>
      </Layer>

      {/* Update indicator */}
      <Layer delay={0.4} from="left" className="bottom-[7%] left-[3%]">
        <div className="animate-float flex items-center gap-2 rounded-full border border-accent/50 bg-elevated/95 py-1.5 pr-3 pl-1.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-accent text-white sm:size-7">
            <RefreshCw className="size-3 sm:size-3.5" />
          </span>
          <span className="text-[9px] font-semibold text-ink sm:text-[11px]">Update ready</span>
        </div>
      </Layer>

      {/* Recent tasks */}
      <Layer delay={0.55} from="right" className="right-0 bottom-0 w-[58%] max-w-[290px]">
        <div className={cn(floatCard, 'animate-float-slow space-y-1.5 p-2.5 sm:p-3.5')}>
          <p className="px-0.5 pb-0.5 text-[9px] font-semibold tracking-wide text-muted uppercase sm:text-[10px]">
            Recent tasks
          </p>
          <StatusRow icon={<FileText className="size-3" />} label="Homepage text updated" status="Done" />
          <StatusRow icon={<Link2 className="size-3" />} label="Broken link fixed" status="Done" />
          <StatusRow icon={<Send className="size-3" />} label="Contact form tested" status="Done" />
          <StatusRow icon={<RefreshCw className="size-3" />} label="Gallery refresh" status="Next" tone="info" />
        </div>
      </Layer>
    </VisualFrame>
  )
}
