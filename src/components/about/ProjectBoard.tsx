import { CircleCheck, LoaderCircle, Circle, MessagesSquare } from 'lucide-react'
import { cn } from '../../lib/cn'

const tasks = [
  { label: 'Discovery call & goals', state: 'done' },
  { label: 'Sitemap & content plan', state: 'done' },
  { label: 'Homepage design review', state: 'active' },
  { label: 'Development & testing', state: 'todo' },
  { label: 'Launch & handover', state: 'todo' },
] as const

/**
 * An illustrative project status board that visualises "transparent process".
 * Clearly marked as an example — it doesn't represent a real client project.
 */
export function ProjectBoard() {
  return (
    <div
      role="img"
      aria-label="Example project board showing a website project's stages: discovery and planning complete, design review in progress, development and launch upcoming."
      className="relative overflow-hidden rounded-3xl border border-line bg-card shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Example project</p>
            <p className="mt-1 font-display text-lg font-semibold text-ink">Business Website</p>
          </div>
          <span className="rounded-full border border-highlight/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-highlight">
            In progress
          </span>
        </div>

        <div className="px-6 pt-5">
          <div className="flex justify-between text-xs text-muted">
            <span>Stage 3 of 5</span>
            <span>Design</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full w-[50%] rounded-full bg-gradient-to-r from-accent to-highlight" />
          </div>
        </div>

        <ul className="space-y-1 px-4 py-5">
          {tasks.map((t) => (
            <li
              key={t.label}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm',
                t.state === 'active' && 'border border-accent/40 bg-elevated',
                t.state === 'todo' && 'text-muted',
                t.state === 'done' && 'text-ink/85',
              )}
            >
              {t.state === 'done' && <CircleCheck className="size-[18px] shrink-0 text-highlight" />}
              {t.state === 'active' && <LoaderCircle className="size-[18px] shrink-0 text-highlight" />}
              {t.state === 'todo' && <Circle className="size-[18px] shrink-0 text-line" />}
              <span className={cn(t.state === 'active' && 'font-semibold text-ink')}>{t.label}</span>
              {t.state === 'active' && (
                <span className="ml-auto hidden text-[11px] text-highlight min-[400px]:inline">Awaiting your feedback</span>
              )}
            </li>
          ))}
        </ul>

        <div className="mx-4 mb-5 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-highlight">
            <MessagesSquare className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-ink">Project update</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Homepage design is ready for your review. Next: development begins after your approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
