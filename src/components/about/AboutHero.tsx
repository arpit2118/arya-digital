import { m } from 'motion/react'
import { routes } from '../../data/site'
import { ease } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { AboutHeroVisual } from './AboutHeroVisual'

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/3 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
      </div>

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10 xl:gap-16">
        <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <m.p
            variants={item}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-highlight uppercase"
          >
            <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-highlight" />
            About ARYA DIGITAL
          </m.p>
          <m.h1
            id="about-hero-heading"
            variants={item}
            className="mt-6 text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink min-[390px]:text-[2.55rem] sm:text-[3.4rem] lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            Building Digital Foundations for Businesses That Want to <span className="text-gradient">Grow.</span>
          </m.h1>
          <m.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            We believe every business deserves a strong digital presence. At ARYA DIGITAL, we combine thoughtful
            design, modern technology, and practical digital strategies to help businesses present themselves
            professionally and connect with more customers.
          </m.p>
          <m.div variants={item} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <Button to={routes.services} size="lg" arrow>
              Explore Our Services
            </Button>
            <Button to={routes.contact} size="lg" variant="secondary">
              Let&apos;s Talk
            </Button>
          </m.div>
        </m.div>

        <AboutHeroVisual />
      </Container>
    </section>
  )
}
