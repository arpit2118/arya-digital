import { Link } from 'react-router-dom'
import { m } from 'motion/react'
import { routes } from '../../data/site'
import { serviceJumpLinks } from '../../data/services'
import { ease } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ServicesHeroVisual } from './visuals/ServicesHeroVisual'

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function ServicesHero() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 size-[420px] rounded-full bg-highlight/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-night" />
      </div>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-16">
        <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <m.p
            variants={item}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-highlight uppercase"
          >
            <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-transparent to-highlight" />
            What we do
          </m.p>
          <m.h1
            id="services-hero-heading"
            variants={item}
            className="mt-6 text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink min-[390px]:text-[2.55rem] sm:text-[3.4rem] lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            Digital Solutions That Move Your Business <span className="text-gradient">Forward.</span>
          </m.h1>
          <m.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            From building your first professional website to strengthening your local online presence, ARYA DIGITAL
            provides practical digital solutions designed around your business goals.
          </m.p>
          <m.div variants={item} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <Button to={routes.contact} size="lg" arrow>
              Discuss Your Project
            </Button>
            <Button to={`${routes.services}#expertise`} size="lg" variant="secondary">
              Explore Our Services
            </Button>
          </m.div>

          <m.nav variants={item} aria-label="Jump to a service" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {serviceJumpLinks.map(({ label, icon: Icon, href }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1.5 pr-3.5 pl-1.5 text-[13px] font-medium text-muted backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight/50 hover:text-ink"
                  >
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-accent/15 text-highlight">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.nav>
        </m.div>

        <ServicesHeroVisual />
      </Container>
    </section>
  )
}
