import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/home'
import { ProjectMockup } from './ProjectMockup'

export function ProjectCard({ name, category, concept, theme, href }: Project) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_30px_70px_-35px_rgba(59,130,246,0.6)]">
      <div className="relative overflow-hidden border-b border-line bg-elevated/40 p-5 sm:p-6">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:-rotate-[0.6deg]">
          <ProjectMockup theme={theme} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-highlight">{category}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-night px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Concept Project
          </span>
        </div>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-[1.4rem]">{name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{concept}</p>
        <Link
          to={href}
          aria-label={`View ${name} concept project`}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-[15px] font-semibold text-ink transition-colors duration-300 hover:text-highlight"
        >
          View Project
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  )
}
