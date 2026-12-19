import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { projectPath, type WorkProject } from '../../data/work'
import { cn } from '../../lib/cn'
import { ProjectPreview } from './ProjectPreview'

/** Honest label for every non-client project. */
export function ConceptBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-highlight/30 bg-accent/10 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-highlight uppercase',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
      Concept Project
    </span>
  )
}

/**
 * "View Demo": a real external link when `demoUrl` exists, otherwise a
 * clearly non-interactive "Demo coming soon" status — never a dead link.
 */
export function DemoAction({ project, className }: { project: WorkProject; className?: string }) {
  if (project.demoUrl) {
    return (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface/70 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight/50',
          className,
        )}
      >
        View Demo
        <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }
  return (
    <span
      className={cn(
        'inline-flex h-11 items-center gap-2 rounded-full border border-dashed border-line px-5 text-sm font-medium text-muted',
        className,
      )}
    >
      <Clock className="size-4 text-highlight/80" aria-hidden="true" />
      Demo coming soon
    </span>
  )
}

interface PortfolioCardProps {
  project: WorkProject
  index: number
  total: number
  /** Full-width editorial layout on large screens. */
  featured?: boolean
  /** Put the preview on the right (featured layout only). */
  reverse?: boolean
}

export function PortfolioCard({ project, index, total, featured, reverse }: PortfolioCardProps) {
  const headingId = `project-${project.slug}`
  const detailHref = projectPath(project.slug)
  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        'group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-card transition-[border-color,box-shadow] duration-500 hover:border-accent/40 hover:shadow-[0_40px_90px_-50px_rgba(59,130,246,0.7)]',
        featured && 'lg:grid lg:grid-cols-[1.4fr_1fr]',
      )}
    >
      {/* Preview stage — mouse shortcut to the details; keyboard users get the button below. */}
      <Link
        to={detailHref}
        tabIndex={-1}
        className={cn('relative block overflow-hidden', featured && reverse && 'lg:order-2')}
        style={{ background: project.stage }}
      >
        <div
          className="pointer-events-none absolute -top-1/4 left-1/2 h-3/4 w-3/4 -translate-x-1/2 rounded-full opacity-30 blur-[80px] transition-opacity duration-700 group-hover:opacity-50"
          style={{ background: project.accent }}
        />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
        <div className={cn('relative px-5 pt-7 pb-6 sm:px-9 sm:pt-10 sm:pb-8', featured && 'lg:px-12 lg:py-14')}>
          <ProjectPreview project={project} view={featured ? 720 : 760} />
        </div>
      </Link>

      {/* Info */}
      <div className={cn('flex flex-col p-6 sm:p-8', featured && 'lg:justify-center lg:p-10 xl:p-12')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ConceptBadge />
          <span aria-hidden="true" className="font-display text-sm font-semibold text-muted">
            {String(index + 1).padStart(2, '0')}
            <span className="text-line"> / {String(total).padStart(2, '0')}</span>
          </span>
        </div>
        <p className="mt-6 text-sm font-semibold text-highlight">{project.industry}</p>
        <h3
          id={headingId}
          className={cn(
            'mt-1.5 font-bold tracking-tight text-ink',
            featured ? 'text-[1.75rem] sm:text-[2.1rem]' : 'text-[1.6rem] sm:text-[1.85rem]',
          )}
        >
          {project.name}
        </h3>
        <p className="mt-1 text-[15px] text-muted">{project.type}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-[#c3d0e2]">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} key features`}>
          {project.features.map((f) => (
            <li key={f} className="rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[13px] text-ink/85">
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3 pt-1 lg:mt-auto lg:pt-8">
          <Link
            to={detailHref}
            className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(96,165,250,0.35),0_10px_30px_-10px_rgba(59,130,246,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4a8df7]"
          >
            Project Details
            <span className="sr-only">: {project.name}</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true" />
          </Link>
          <DemoAction project={project} />
        </div>
      </div>
    </article>
  )
}
