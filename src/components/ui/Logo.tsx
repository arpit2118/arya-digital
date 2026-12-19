import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

/** The "AD" icon on its own — for compact spots such as loaders and badges. */
export function LogoMark({ className }: { className?: string }) {
  return <img src="/logo-mark.png" alt="" aria-hidden="true" className={cn('size-9 object-contain', className)} />
}

/** Full ARYA DIGITAL wordmark (icon, name and tagline), linking home. */
export function Logo({ onClick, className }: { onClick?: () => void; className?: string }) {
  return (
    <Link to="/" onClick={onClick} className="group flex shrink-0 items-center" aria-label="ARYA DIGITAL — Home">
      <img
        src="/logo.png"
        alt="ARYA DIGITAL — Building Digital Presence. Growing Businesses."
        width={1225}
        height={200}
        className={cn(
          'h-9 w-auto transition-opacity duration-300 group-hover:opacity-90 sm:h-11',
          className,
        )}
      />
    </Link>
  )
}
