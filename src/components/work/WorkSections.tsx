import { useMemo, useState } from 'react'
import { m } from 'motion/react'
import { FolderSearch, Info } from 'lucide-react'
import { routes } from '../../data/site'
import { capabilities, creativePrinciples, workCategories, workProjects, type WorkFilterId } from '../../data/work'
import { ease, fadeUp, stagger } from '../../lib/motion'
import { FeatureCard } from '../cards/FeatureCard'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { PortfolioCard } from './PortfolioCard'
import { ProjectFilter } from './ProjectFilter'
import { DesignBoardVisual, WorkHeroVisual } from './WorkVisuals'

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function WorkHero() {
  return (
    <section aria-labelledby="work-hero-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 size-[420px] rounded-full bg-highlight/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-night" />
      </div>
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10 xl:gap-14">
        <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <m.p
            variants={heroItem}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-highlight uppercase"
          >
            <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-transparent to-highlight" />
            Our work
          </m.p>
          <m.h1
            id="work-hero-heading"
            variants={heroItem}
            className="mt-6 text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink min-[390px]:text-[2.55rem] sm:text-[3.4rem] lg:text-[3.5rem] xl:text-[4rem]"
          >
            Digital Experiences Designed to Make Businesses <span className="text-gradient">Stand Out.</span>
          </m.h1>
          <m.p variants={heroItem} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Explore our website design concepts and creative work. Every project reflects our approach to combining
            thoughtful design, modern technology, and business-focused digital experiences.
          </m.p>
          <m.div variants={heroItem} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <Button to={routes.contact} size="lg" arrow>
              Start Your Project
            </Button>
            <Button to={`${routes.work}#projects`} size="lg" variant="secondary">
              Explore Projects
            </Button>
          </m.div>
          <m.p variants={heroItem} className="mt-8 flex items-center gap-2 text-sm text-muted">
            <Info className="size-4 shrink-0 text-highlight" aria-hidden="true" />
            Projects shown are concept designs created by ARYA DIGITAL.
          </m.p>
        </m.div>
        <WorkHeroVisual />
      </Container>
    </section>
  )
}

export function WorkIntro() {
  return (
    <section
      aria-labelledby="work-intro-heading"
      className="relative overflow-hidden border-y border-line bg-surface py-24 sm:py-32"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div>
          <SectionHeading
            id="work-intro-heading"
            eyebrow="Design with purpose"
            title="Every Business Deserves a Digital Presence That Feels Its Own."
            description="We believe every business has a unique identity. Our approach is to create digital experiences that reflect that identity while making information easy to discover and interactions simple for customers."
          />
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-muted">
              This portfolio brings together concept projects and demonstration websites that show how we approach
              different industries. As ARYA DIGITAL grows, completed client work will be added here — always clearly
              labelled, so you know exactly what you are looking at.
            </p>
            <dl className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                { t: 'Concepts', d: 'Design explorations' },
                { t: 'Demos', d: 'Live builds, coming soon' },
                { t: 'Client work', d: 'Added as we grow' },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border border-line bg-card p-4">
                  <dt className="font-display text-base font-semibold text-ink sm:text-lg">{x.t}</dt>
                  <dd className="mt-1 text-[13px] text-muted sm:text-sm">{x.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="min-w-0">
          <DesignBoardVisual />
        </Reveal>
      </Container>
    </section>
  )
}

export function FeaturedProjects() {
  const [filter, setFilter] = useState<WorkFilterId>('all')

  const counts = useMemo(() => {
    const c = Object.fromEntries(workCategories.map((x) => [x.id, 0])) as Record<WorkFilterId, number>
    for (const p of workProjects) c[p.category]++
    c.all = workProjects.length
    return c
  }, [])

  const visible = filter === 'all' ? workProjects : workProjects.filter((p) => p.category === filter)
  const label = workCategories.find((c) => c.id === filter)!.label

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative scroll-mt-16 py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected work"
          align="center"
          title="Explore Our Creative Work."
          description="A look at different digital experiences designed for businesses across industries."
        />
        <Reveal delay={0.1} className="mt-10 sm:mt-12">
          <ProjectFilter options={workCategories} value={filter} onChange={setFilter} counts={counts} />
        </Reveal>
        <p className="mt-6 text-center text-sm text-muted" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {filter !== 'all' && <> in {label}</>}
        </p>

        {/* Keyed by filter: the grid remounts instantly and cards stagger in. */}
          {visible.length ? (
            <m.ul
              key={filter}
              className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8"
              initial="hidden"
              animate="visible"
              variants={stagger(0.08)}
            >
              {visible.map((project, i) => {
                // Editorial rhythm: a full-width feature, then a pair — alternating sides.
                const featured = i % 3 === 0
                return (
                  <m.li key={project.slug} variants={fadeUp} className={featured ? 'lg:col-span-2' : undefined}>
                    <PortfolioCard
                      project={project}
                      index={workProjects.indexOf(project)}
                      total={workProjects.length}
                      featured={featured}
                      reverse={Math.floor(i / 3) % 2 === 1}
                    />
                  </m.li>
                )
              })}
            </m.ul>
          ) : (
            <m.div
              key={`empty-${filter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-10 max-w-lg rounded-3xl border border-dashed border-line bg-card px-6 py-14 text-center"
            >
              <FolderSearch className="mx-auto size-10 text-highlight" strokeWidth={1.5} aria-hidden="true" />
              <p className="mt-5 font-display text-xl font-semibold text-ink">No {label.toLowerCase()} projects yet</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                We&apos;re adding new work regularly. If you run a business in this industry, we&apos;d love to talk
                about what we could create for you.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-surface/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-highlight/50"
                >
                  View all projects
                </button>
                <Button to={routes.contact} arrow>
                  Discuss your project
                </Button>
              </div>
            </m.div>
          )}

        <Reveal>
          <p className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted sm:items-center">
            <Info className="mt-0.5 size-4 shrink-0 text-highlight sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">About these projects:</strong> all six are concept designs
              created by ARYA DIGITAL to demonstrate our approach. They are not completed client projects, and the
              businesses shown are fictional.
            </span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="relative border-y border-line bg-surface py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
      />
      <Container className="relative">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Our capabilities"
          align="center"
          title="From First Idea to a Complete Digital Experience."
          description="The types of websites we design and develop — each one scoped around your business and what your customers need."
        />
        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <RevealItem as="li" key={c.title}>
              <FeatureCard {...c} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}

export function CreativeApproach() {
  return (
    <section aria-labelledby="approach-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]"
      />
      <Container className="relative">
        <SectionHeading
          id="approach-heading"
          eyebrow="Our creative approach"
          align="center"
          title="Thoughtful Design. Practical Development. Meaningful Experiences."
        />
        <m.ol
          className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          variants={stagger(0.12)}
        >
          {creativePrinciples.map((p) => (
            <m.li
              key={p.number}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-highlight/40 to-transparent transition-colors duration-700 group-hover:via-highlight"
              />
              <p
                aria-hidden="true"
                className="font-display text-[5.5rem] leading-none font-extrabold tracking-tighter text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_#263247] group-hover:[-webkit-text-stroke:1.5px_#60A5FA]"
              >
                {p.number}
              </p>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                <span className="sr-only">Step {p.number}: </span>
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{p.description}</p>
            </m.li>
          ))}
        </m.ol>
      </Container>
    </section>
  )
}
