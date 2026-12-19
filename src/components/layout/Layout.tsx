import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { LogoMark } from '../ui/Logo'

/** Scrolls to top on route change, or to the #hash target if one is given. */
function ScrollManager() {
  // `key` changes on every navigation, so re-clicking the same #anchor still scrolls.
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Lazy routes may render a moment later (slower on a cold load), so poll
    // for up to ~4s. Timers keep running before first paint, unlike rAF.
    let tries = 0
    let timer = 0
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) return el.scrollIntoView({ block: 'start' })
      // Target not on screen yet (new page loading) — start from the top meanwhile.
      if (tries === 0) window.scrollTo(0, 0)
      if (tries++ < 80) timer = window.setTimeout(find, 50)
    }
    find()
    return () => window.clearTimeout(timer)
  }, [pathname, hash, key])
  return null
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center" aria-busy="true">
              <LogoMark className="size-16 animate-pulse-soft" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
