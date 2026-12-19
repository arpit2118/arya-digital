import type { WorkProject } from '../../data/work'
import { cn } from '../../lib/cn'
import { Browser, Phone, Screen } from './Screen'
import { DESKTOP_W, MOBILE_W, projectScreens } from './screens'

interface ProjectPreviewProps {
  project: WorkProject
  /** Visible desktop window height at design size (page scrolls on hover). */
  view?: number
  showPhone?: boolean
  className?: string
}

/**
 * Desktop browser + overlapping phone for one concept project.
 * One accessible image; the rendered screens are decorative.
 */
export function ProjectPreview({ project, view = 760, showPhone = true, className }: ProjectPreviewProps) {
  const { Desktop, Mobile } = projectScreens[project.slug]
  return (
    <div
      role="img"
      aria-label={`${project.name} concept website preview. ${project.previewAlt}`}
      className={cn('relative', showPhone && 'pr-[9%] pb-[7%]', className)}
    >
      <Browser domain={project.domain}>
        <Screen width={DESKTOP_W} view={view} scrollOnHover>
          <Desktop />
        </Screen>
      </Browser>
      {showPhone && (
        <Phone className="absolute right-0 bottom-0 w-[23%] transition-transform duration-700 ease-out group-hover:-translate-y-2">
          <Screen width={MOBILE_W} view={844}>
            <Mobile />
          </Screen>
        </Phone>
      )}
    </div>
  )
}
