import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, type LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface ButtonProps {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: boolean
  /** Optional leading icon. */
  icon?: LucideIcon
  /** Open in a new tab (external links only). */
  external?: boolean
  className?: string
  onClick?: () => void
}

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ease-out focus-visible:outline-offset-4 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white shadow-[0_0_0_1px_rgba(96,165,250,0.35),0_10px_30px_-10px_rgba(59,130,246,0.7)] hover:bg-[#4a8df7] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(147,197,253,0.5),0_18px_40px_-12px_rgba(59,130,246,0.85)]',
  secondary:
    'border border-line bg-surface/70 text-ink backdrop-blur hover:-translate-y-0.5 hover:border-highlight/50 hover:bg-elevated',
  ghost: 'text-highlight hover:text-ink',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px] sm:text-base',
}

/**
 * Link-based button. Internal paths use React Router; anything else
 * (mailto:, tel:, https:) renders a plain anchor.
 */
export function Button({
  to,
  children,
  variant = 'primary',
  size = 'md',
  arrow,
  icon: Icon,
  external,
  className,
  onClick,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="size-[18px] shrink-0" />}
      <span>{children}</span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to.startsWith('/')) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }
  return (
    <a
      href={to}
      className={classes}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}
