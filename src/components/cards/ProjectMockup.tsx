import type { ProjectTheme } from '../../data/home'

interface ThemeSpec {
  url: string
  brand: string
  bg: string
  accent: string
  accentText: string
  eyebrow: string
  headline: string
  cta: string
  nav: string[]
  tiles: string[]
  fontClass: string
}

const themes: Record<ProjectTheme, ThemeSpec> = {
  fitness: {
    url: 'ironcorefitness.demo',
    brand: 'IRONCORE',
    bg: 'linear-gradient(140deg,#1a0f0a 0%,#0c0c10 60%)',
    accent: '#F97316',
    accentText: '#0c0c10',
    eyebrow: 'STRENGTH · CONDITIONING',
    headline: 'Train harder.\nBecome unstoppable.',
    cta: 'Book a Trial',
    nav: ['Programs', 'Membership', 'Trainers'],
    tiles: ['Strength', 'HIIT', 'Personal'],
    fontClass: 'uppercase tracking-tight italic',
  },
  academy: {
    url: 'brightpathacademy.demo',
    brand: 'BrightPath',
    bg: 'linear-gradient(140deg,#14163a 0%,#0b1024 70%)',
    accent: '#FBBF24',
    accentText: '#14163a',
    eyebrow: 'ADMISSIONS OPEN',
    headline: 'Your path to\nconfident results.',
    cta: 'Enquire Now',
    nav: ['Courses', 'Faculty', 'Admissions'],
    tiles: ['JEE', 'NEET', 'Foundation'],
    fontClass: '',
  },
  restaurant: {
    url: 'theurbanplate.demo',
    brand: 'The Urban Plate',
    bg: 'linear-gradient(140deg,#0d1f1a 0%,#0b0f0e 70%)',
    accent: '#E7C79A',
    accentText: '#0b0f0e',
    eyebrow: 'MODERN INDIAN KITCHEN',
    headline: 'Seasonal plates,\nwarm tables.',
    cta: 'Reserve a Table',
    nav: ['Menu', 'About', 'Visit'],
    tiles: ['Starters', 'Mains', 'Desserts'],
    fontClass: 'font-serif',
  },
}

/** A stylised, CSS-only preview of a concept website (no images to load). */
export function ProjectMockup({ theme }: { theme: ProjectTheme }) {
  const t = themes[theme]
  return (
    <div
      role="img"
      aria-label={`Website preview mockup for the ${t.brand} concept, showing its homepage hero section`}
      className="relative overflow-hidden rounded-xl border border-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
    >
      {/* browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0b0f1a] px-3 py-2.5">
        <span className="size-2 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2 rounded-full bg-[#febc2e]/80" />
        <span className="size-2 rounded-full bg-[#28c840]/80" />
        <span className="ml-2 truncate rounded-md bg-white/5 px-2.5 py-0.5 text-[10px] text-white/50">{t.url}</span>
      </div>

      <div className="relative flex aspect-[16/11] flex-col p-4 sm:p-5" style={{ background: t.bg }}>
        {/* glow */}
        <div
          className="absolute -top-10 -right-10 size-40 rounded-full opacity-30 blur-3xl"
          style={{ background: t.accent }}
        />
        {/* nav */}
        <div className="relative flex items-center justify-between">
          <span className={`text-[11px] font-extrabold ${t.fontClass}`} style={{ color: t.accent }}>
            {t.brand}
          </span>
          <div className="flex items-center gap-2.5">
            {t.nav.map((n) => (
              <span key={n} className="hidden text-[9px] text-white/55 min-[400px]:inline">
                {n}
              </span>
            ))}
            <span className="rounded-full px-2 py-0.5 text-[8px] font-bold" style={{ background: t.accent, color: t.accentText }}>
              {t.cta}
            </span>
          </div>
        </div>
        {/* hero */}
        <div className="relative mt-5 sm:mt-6">
          <p className="text-[8px] font-semibold tracking-[0.2em] text-white/50">{t.eyebrow}</p>
          <p
            className={`mt-1.5 text-[19px] leading-[1.08] font-extrabold whitespace-pre-line text-white sm:text-[21px] ${t.fontClass}`}
          >
            {t.headline}
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full px-2.5 py-1 text-[8px] font-bold" style={{ background: t.accent, color: t.accentText }}>
              {t.cta}
            </span>
            <span className="rounded-full border border-white/20 px-2.5 py-1 text-[8px] text-white/70">Learn more</span>
          </div>
        </div>
        {/* tiles */}
        <div className="relative mt-auto grid grid-cols-3 gap-1.5 pt-4">
          {t.tiles.map((tile, i) => (
            <div key={tile} className="rounded-md border border-white/10 bg-white/[0.04] p-1.5">
              <div
                className="h-5 rounded-sm"
                style={{ background: i === 0 ? t.accent : 'rgba(255,255,255,0.08)', opacity: i === 0 ? 0.85 : 1 }}
              />
              <p className="mt-1 truncate text-[8px] text-white/60">{tile}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
