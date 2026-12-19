import { useId, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../../lib/cn'

/**
 * Illustrative "photography" for concept screens — SVG/CSS only, so there are
 * no stock images to license or download. Decorative: screens sit inside a
 * role="img" wrapper that carries the description.
 */

export function Photo({
  className,
  style,
  bg,
  children,
}: {
  className?: string
  style?: CSSProperties
  bg: string
  children?: ReactNode
}) {
  return (
    // Only default to `relative` when the caller hasn't positioned it — both
    // classes on one element would let CSS order decide, collapsing absolute layers.
    <div
      className={cn(!/\b(absolute|fixed|sticky)\b/.test(className ?? '') && 'relative', 'overflow-hidden', className)}
      style={{ background: bg, ...style }}
    >
      {children}
      {/* film grain-ish sheen */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,rgba(255,255,255,0.14),transparent_55%)]" />
    </div>
  )
}

/** Top-down plated dish. `variant` changes the food arrangement. */
export function Plate({ className, variant = 0 }: { className?: string; variant?: number }) {
  const foods = [
    [
      { cx: 88, cy: 92, r: 30, c: '#C2683F' },
      { cx: 118, cy: 108, r: 20, c: '#E9B44C' },
      { cx: 104, cy: 70, r: 14, c: '#6B8F4E' },
      { cx: 72, cy: 118, r: 10, c: '#F5EFE6' },
    ],
    [
      { cx: 100, cy: 100, r: 34, c: '#8C3B22' },
      { cx: 84, cy: 84, r: 10, c: '#7FA35B' },
      { cx: 120, cy: 116, r: 12, c: '#F2D49B' },
      { cx: 118, cy: 82, r: 7, c: '#E05A47' },
    ],
    [
      { cx: 100, cy: 100, r: 28, c: '#F2E3C9' },
      { cx: 100, cy: 100, r: 16, c: '#B5523B' },
      { cx: 78, cy: 112, r: 8, c: '#7FA35B' },
      { cx: 124, cy: 88, r: 9, c: '#5C2E1F' },
    ],
  ][variant % 3]
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <ellipse cx="108" cy="110" rx="92" ry="90" fill="rgba(0,0,0,0.35)" />
      <circle cx="100" cy="100" r="88" fill="#EDE6DA" />
      <circle cx="100" cy="100" r="74" fill="#F8F4EC" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#E2D8C6" strokeWidth="2" />
      {foods.map((f, i) => (
        <circle key={i} cx={f.cx} cy={f.cy} r={f.r} fill={f.c} />
      ))}
      {[...Array(7)].map((_, i) => (
        <circle
          key={`s${i}`}
          cx={70 + ((i * 37) % 60)}
          cy={66 + ((i * 23) % 70)}
          r="2.2"
          fill="#3F5B2E"
          opacity="0.8"
        />
      ))}
    </svg>
  )
}

/** Dusk skyline with lit windows. */
export function Skyline({ className, gold = '#C8A46A' }: { className?: string; gold?: string }) {
  const towers = [
    { x: 20, w: 70, h: 210 },
    { x: 100, w: 90, h: 290 },
    { x: 200, w: 60, h: 180 },
    { x: 270, w: 110, h: 340 },
    { x: 390, w: 70, h: 240 },
    { x: 470, w: 95, h: 300 },
    { x: 575, w: 65, h: 200 },
  ]
  const gid = `sky-${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 660 400" preserveAspectRatio="xMidYMax slice" className={className}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2D33" />
          <stop offset="1" stopColor="#15171B" />
        </linearGradient>
      </defs>
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={400 - t.h} width={t.w} height={t.h} fill={`url(#${gid})`} />
          {[...Array(Math.floor(t.h / 26))].map((_, r) =>
            [...Array(Math.floor(t.w / 18))].map((__, c) =>
              (r * 7 + c * 3 + i) % 4 === 0 ? (
                <rect
                  key={`${r}-${c}`}
                  x={t.x + 8 + c * 18}
                  y={400 - t.h + 12 + r * 26}
                  width="9"
                  height="13"
                  fill={gold}
                  opacity={0.55 + ((r + c) % 3) * 0.15}
                />
              ) : null,
            ),
          )}
        </g>
      ))}
    </svg>
  )
}

/** Modern villa elevation for listing cards. */
export function Villa({ className, tone = 0 }: { className?: string; tone?: number }) {
  const wall = ['#E7E5E4', '#D6D3D1', '#F5F5F4'][tone % 3]
  const glass = '#C8A46A'
  return (
    <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMax slice" className={className}>
      <rect x="0" y="150" width="300" height="30" fill="#3F4A3A" />
      <rect x="40" y="70" width="150" height="85" fill={wall} />
      <rect x="150" y="40" width="120" height="115" fill="#2A2D33" />
      <rect x="30" y="62" width="170" height="10" fill="#1C1E22" />
      <rect x="140" y="32" width="140" height="10" fill="#1C1E22" />
      <rect x="60" y="92" width="50" height="40" fill={glass} opacity="0.75" />
      <rect x="125" y="92" width="18" height="63" fill="#4B3A28" />
      <rect x="165" y="58" width="90" height="34" fill={glass} opacity="0.85" />
      <rect x="165" y="104" width="90" height="42" fill={glass} opacity="0.6" />
      <circle cx="22" cy="132" r="18" fill="#4D6B43" />
      <circle cx="285" cy="136" r="14" fill="#4D6B43" />
    </svg>
  )
}

/** Barbell + plates. */
export function Barbell({ className, color = '#F97316' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className}>
      <rect x="20" y="54" width="360" height="12" rx="6" fill="#52525B" />
      <rect x="54" y="14" width="26" height="92" rx="6" fill="#18181B" stroke={color} strokeWidth="3" />
      <rect x="84" y="26" width="18" height="68" rx="5" fill="#27272A" />
      <rect x="320" y="14" width="26" height="92" rx="6" fill="#18181B" stroke={color} strokeWidth="3" />
      <rect x="298" y="26" width="18" height="68" rx="5" fill="#27272A" />
    </svg>
  )
}

/** Athletic figure silhouette (abstract). */
export function Athlete({ className, color = '#F97316' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className}>
      <circle cx="100" cy="38" r="22" fill="#1C1C20" />
      <path d="M60 80 Q100 62 140 80 L150 150 Q100 162 50 150 Z" fill="#1C1C20" />
      <path d="M60 82 L18 40 L30 30 L74 70 Z" fill="#1C1C20" />
      <path d="M140 82 L182 40 L170 30 L126 70 Z" fill="#1C1C20" />
      <rect x="4" y="22" width="192" height="8" rx="4" fill="#3F3F46" />
      <rect x="0" y="8" width="14" height="36" rx="3" fill={color} />
      <rect x="186" y="8" width="14" height="36" rx="3" fill={color} />
      <path d="M62 150 L56 250 L80 250 L98 160 Z" fill="#1C1C20" />
      <path d="M138 150 L144 250 L120 250 L102 160 Z" fill="#1C1C20" />
    </svg>
  )
}

/** Skincare bottles still life. */
export function Bottles({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className}>
      <ellipse cx="120" cy="188" rx="110" ry="10" fill="rgba(59,48,42,0.18)" />
      <rect x="40" y="70" width="46" height="116" rx="10" fill="#F3E6DA" />
      <rect x="52" y="44" width="22" height="30" rx="4" fill="#B98E6E" />
      <rect x="48" y="112" width="30" height="20" rx="3" fill="#E4CDBA" />
      <rect x="98" y="40" width="54" height="146" rx="14" fill="#E9D3C4" />
      <rect x="112" y="18" width="26" height="26" rx="6" fill="#3B302A" />
      <rect x="106" y="98" width="38" height="28" rx="4" fill="#F7F1EB" />
      <rect x="164" y="112" width="48" height="74" rx="24" fill="#D9B99B" />
      <rect x="176" y="96" width="24" height="20" rx="5" fill="#F7F1EB" />
      <path d="M14 186 C 10 140, 30 120, 34 100 C 40 130, 30 160, 26 186 Z" fill="#9CAF88" />
      <path d="M22 186 C 30 150, 18 130, 8 118 C 4 146, 10 170, 18 186 Z" fill="#7E9670" />
    </svg>
  )
}

/** Soft abstract face profile line art. */
export function Profile({ className, stroke = '#B98E6E' }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 200 240" className={className} fill="none">
      <path
        d="M120 20 C 70 20, 50 60, 56 96 C 60 118, 46 128, 40 140 C 36 148, 48 150, 52 152 C 50 162, 54 168, 60 170 C 56 178, 62 186, 72 186 C 80 200, 96 206, 112 200 L 118 236"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M120 20 C 170 24, 190 80, 170 130 C 160 160, 150 190, 156 236" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <circle cx="82" cy="94" r="3" fill={stroke} />
    </svg>
  )
}

/** Abstract interior with pendant lights (restaurant ambience). */
export function Interior({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="300" height="200" fill="#13241F" />
      <rect y="140" width="300" height="60" fill="#0B1512" />
      {[60, 150, 240].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="48" stroke="#3B4A44" strokeWidth="2" />
          <path d={`M${x - 18} 66 Q${x} 40 ${x + 18} 66 Z`} fill="#E7C79A" />
          <ellipse cx={x} cy="70" rx="46" ry="20" fill="#E7C79A" opacity="0.18" />
        </g>
      ))}
      <rect x="30" y="128" width="100" height="10" rx="3" fill="#5C3A26" />
      <rect x="170" y="128" width="100" height="10" rx="3" fill="#5C3A26" />
      <circle cx="80" cy="122" r="6" fill="#F5EFE6" />
      <circle cx="220" cy="122" r="6" fill="#F5EFE6" />
    </svg>
  )
}
