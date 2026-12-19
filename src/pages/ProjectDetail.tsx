import { Link, useParams } from 'react-router-dom'
import { m } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Info, Monitor, Palette, Smartphone, Type } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { routes } from '../data/site'
import { projectPath, workProjects } from '../data/work'
import { ease } from '../lib/motion'
import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { CTASection } from '../components/shared/CTASection'
import { ConceptBadge, DemoAction } from '../components/work/PortfolioCard'
import { ProjectPreview } from '../components/work/ProjectPreview'
import { Browser, Phone, Screen } from '../components/work/Screen'
import { DESKTOP_W, MOBILE_W, projectScreens } from '../components/work/screens'
import { PhotoGallery } from '../components/shared/PhotoGallery'
import { pagePhotos } from '../data/images'
import NotFound from './NotFound'

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = workProjects.findIndex((p) => p.slug === slug)
  const project = workProjects[index]

  useDocumentMeta(
    project
      ? {
          title: `${project.name} — ${project.type} | ARYA DIGITAL`,
          description: `${project.description} A concept project by ARYA DIGITAL.`,
        }
      : { title: 'Page not found | ARYA DIGITAL' },
  )

  if (!project) return <NotFound />

  const { Desktop, Mobile } = projectScreens[project.slug]
  const prev = workProjects[(index - 1 + workProjects.length) % workProjects.length]
  const next = workProjects[(index + 1) % workProjects.length]

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="project-heading" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid mask-fade absolute inset-0 opacity-50" />
          <div
            className="absolute -top-40 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
            style={{ background: project.accent }}
          />
        </div>
        <Container className="relative">
          <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <m.div variants={item}>
              <Link
                to={`${routes.work}#projects`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> All projects
              </Link>
            </m.div>
            <m.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <ConceptBadge />
              <span className="rounded-full border border-line bg-surface/70 px-3 py-1 text-[13px] font-medium text-muted">
                {project.industry}
              </span>
            </m.div>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
              <div>
                <m.h1
                  id="project-heading"
                  variants={item}
                  className="text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.2rem]"
                >
                  {project.name}
                </m.h1>
                <m.p variants={item} className="mt-3 text-lg font-medium text-highlight sm:text-xl">
                  {project.type}
                </m.p>
              </div>
              <m.div variants={item}>
                <p className="text-base leading-relaxed text-muted sm:text-lg">{project.description}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button to={routes.contact} arrow>
                    Start a Similar Project
                  </Button>
                  <DemoAction project={project} />
                </div>
              </m.div>
            </div>
          </m.div>

          <Reveal delay={0.2} className="mt-14 sm:mt-20">
            <div
              className="group relative overflow-hidden rounded-[2rem] border border-line px-4 pt-8 pb-6 sm:px-10 sm:pt-14 sm:pb-10 lg:px-20"
              style={{ background: project.stage }}
            >
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
              <ProjectPreview project={project} view={720} className="relative mx-auto max-w-5xl" />
              <p className="relative mt-6 text-center text-xs text-white/60">
                Hover or focus the preview to scroll through the homepage concept.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Concept notice */}
      <Container>
        <Reveal>
          <p className="flex items-start gap-3 rounded-2xl border border-highlight/25 bg-accent/10 px-5 py-4 text-sm leading-relaxed text-[#c3d0e2] sm:items-center">
            <Info className="mt-0.5 size-4 shrink-0 text-highlight sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">Concept project:</strong> {project.name} is a fictional
              business. This website was designed by ARYA DIGITAL to demonstrate our approach for the{' '}
              {project.industry.toLowerCase()} industry — it is not a client project.
            </span>
          </p>
        </Reveal>
      </Container>

      {/* Overview: features + design direction */}
      <section aria-labelledby="overview-heading" className="py-24 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading id="overview-heading" eyebrow="The concept" title="What the Website Includes." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3.5 text-[15px] text-ink/90">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-highlight">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1} className="rounded-3xl border border-line bg-card p-7 sm:p-9">
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">Design Direction</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">{project.direction}</p>
            <div className="mt-8 border-t border-line pt-7">
              <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-ink">
                <Palette className="size-4 text-highlight" aria-hidden="true" /> Colour palette
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.palette.map((c) => (
                  <li key={c.hex}>
                    <span className="block h-14 rounded-xl border border-white/10" style={{ background: c.hex }} aria-hidden="true" />
                    <p className="mt-2 text-[13px] font-medium text-ink">{c.name}</p>
                    <p className="font-mono text-xs text-muted">{c.hex}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 border-t border-line pt-7">
              <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-ink">
                <Type className="size-4 text-highlight" aria-hidden="true" /> Typography
              </h3>
              <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
                <div className="rounded-xl bg-surface px-4 py-3">
                  <dt className="text-xs text-muted">Headings</dt>
                  <dd className="mt-0.5 text-ink">{project.typography.heading}</dd>
                </div>
                <div className="rounded-xl bg-surface px-4 py-3">
                  <dt className="text-xs text-muted">Body</dt>
                  <dd className="mt-0.5 text-ink">{project.typography.body}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Full page + mobile */}
      <section aria-labelledby="screens-heading" className="border-y border-line bg-surface py-24 sm:py-28">
        <Container>
          <SectionHeading
            id="screens-heading"
            eyebrow="Responsive design"
            title="The Full Homepage, on Every Screen."
            description="The complete homepage concept on desktop, alongside the mobile layout."
          />
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_280px] lg:gap-12">
            <Reveal className="min-w-0">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-muted">
                <Monitor className="size-4 text-highlight" aria-hidden="true" /> Desktop
              </p>
              <div role="img" aria-label={`Full desktop homepage concept for ${project.name}. ${project.previewAlt}`}>
                <Browser domain={project.domain}>
                  <Screen width={DESKTOP_W}>
                    <Desktop />
                  </Screen>
                </Browser>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto w-full max-w-[280px] lg:sticky lg:top-28">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-muted">
                <Smartphone className="size-4 text-highlight" aria-hidden="true" /> Mobile
              </p>
              <div role="img" aria-label={`Mobile layout for ${project.name}. ${project.mobileAlt}`}>
                <Phone>
                  <Screen width={MOBILE_W} view={844}>
                    <Mobile />
                  </Screen>
                </Phone>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Prev / next */}
      <nav aria-label="More concept projects" className="py-20 sm:py-24">
        <Container className="grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, dir: 'Previous project', Icon: ArrowLeft },
            { p: next, dir: 'Next project', Icon: ArrowRight },
          ].map(({ p, dir, Icon }, i) => (
            <Link
              key={dir}
              to={projectPath(p.slug)}
              className={`group flex items-center gap-5 rounded-3xl border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 sm:p-7 ${i === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-highlight transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold tracking-[0.15em] text-muted uppercase">{dir}</span>
                <span className="mt-1 block truncate font-display text-lg font-semibold text-ink sm:text-xl">{p.name}</span>
                <span className="block text-sm text-highlight">{p.industry}</span>
              </span>
            </Link>
          ))}
        </Container>
      </nav>

      <PhotoGallery
        id="project-gallery-heading"
        eyebrow="Moodboard"
        title="Inspiration Behind the Concept."
        photos={pagePhotos.project}
        tone="surface"
      />

      <CTASection
        id="project-cta-heading"
        title="Want a Website Like This?"
        description={`Let's talk about your business and design a website that fits your brand — whether you're in ${project.industry.toLowerCase()} or any other industry.`}
        primary={{ label: 'Start Your Project', to: routes.contact }}
        secondary={{ label: 'View All Projects', to: `${routes.work}#projects` }}
      />
    </>
  )
}
