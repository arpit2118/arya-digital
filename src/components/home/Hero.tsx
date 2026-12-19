import { m } from 'motion/react'
import { routes, site } from '../../data/site'
import { trustPoints } from '../../data/home'
import { ease } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { HeroVisual } from './HeroVisual'

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44">
      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-highlight/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
      </div>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-16">
        <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <m.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1.5 pr-4 pl-2 text-[13px] text-muted backdrop-blur"
          >
            <span className="relative flex size-5 items-center justify-center rounded-full bg-accent/15">
              <span className="animate-pulse-soft size-2 rounded-full bg-highlight" />
            </span>
            <span className="sm:hidden">Digital agency · Delhi NCR</span>
            <span className="hidden sm:inline">Digital agency for {site.serviceArea}</span>
          </m.p>

          <m.h1
            id="hero-heading"
            variants={item}
            className="mt-7 text-[2.55rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink min-[390px]:text-[2.8rem] sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]"
          >
            We Build Digital Experiences That Help Businesses <span className="text-gradient">Grow.</span>
          </m.h1>

          <m.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            From high-performing websites to stronger local visibility, we help businesses build a powerful digital
            presence that attracts customers and creates opportunities.
          </m.p>

          <m.div variants={item} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <Button to={routes.contact} size="lg" arrow>
              Let&apos;s Build Your Website
            </Button>
            <Button to="#services" size="lg" variant="secondary">
              Explore Our Services
            </Button>
          </m.div>

          <m.ul variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-3" aria-label="How we work">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-muted">
                <Icon className="size-4 text-highlight" aria-hidden="true" />
                {label}
              </li>
            ))}
          </m.ul>
        </m.div>

        <HeroVisual />
      </Container>
    </section>
  )
}
