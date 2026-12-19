import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks, routes } from '../../data/site'
import { cn } from '../../lib/cn'
import { ease } from '../../lib/motion'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((typeof next === 'function' ? next(open) : next) ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll + close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
        solid ? 'border-line/80 bg-night/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex w-full max-w-7xl items-center justify-between px-5 transition-[height] duration-500 sm:px-8',
          scrolled ? 'h-16' : 'h-20',
        )}
      >
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300',
                  isActive ? 'text-ink' : 'text-muted hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <m.span
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, ease }}
                      className="absolute inset-0 -z-10 rounded-full border border-line bg-elevated/60"
                    />
                  )}
                  {link.label}
                </>
              )}
            </NavLink>
          ))}
          <Button to={routes.contact} className="ml-4" arrow>
            Let&apos;s Talk
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/70 text-ink transition-colors hover:border-highlight/50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden border-t border-line bg-night/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col px-5 pt-6 pb-10 sm:px-8">
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <m.li
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between border-b border-line/70 py-4 font-display text-2xl font-semibold',
                          isActive ? 'text-ink' : 'text-muted',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {link.label}
                          {isActive && <span className="size-2 rounded-full bg-highlight" aria-hidden="true" />}
                        </>
                      )}
                    </NavLink>
                  </m.li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button to={routes.contact} size="lg" arrow className="w-full">
                  Let&apos;s Talk
                </Button>
                <p className="mt-4 text-center text-sm text-muted">Serving Dadri, Greater Noida &amp; Delhi NCR</p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
