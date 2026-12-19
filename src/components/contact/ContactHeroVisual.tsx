import { m } from 'motion/react'
import { Check, Inbox, Paperclip, SendHorizontal } from 'lucide-react'
import { ease } from '../../lib/motion'

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 18, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, delay, ease },
})

function Bubble({ from, children, delay }: { from: 'client' | 'agency'; children: string; delay: number }) {
  const client = from === 'client'
  return (
    <m.div {...pop(delay)} className={client ? 'flex justify-end' : 'flex items-end gap-2.5'}>
      {!client && (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent font-display text-[11px] font-extrabold text-white">
          A
        </span>
      )}
      <p
        className={
          client
            ? 'max-w-[78%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-[13px] leading-relaxed text-white shadow-[0_10px_30px_-12px_rgba(59,130,246,0.8)] sm:text-sm'
            : 'max-w-[78%] rounded-2xl rounded-bl-md border border-line bg-elevated px-4 py-2.5 text-[13px] leading-relaxed text-[#dbe4f0] sm:text-sm'
        }
      >
        {children}
      </p>
    </m.div>
  )
}

/**
 * Abstract "conversation" composition for the contact hero: a message
 * thread with two floating cards. Purely illustrative — exposed to
 * assistive tech as a single image.
 */
export function ContactHeroVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of a business owner messaging ARYA DIGITAL about a new website project"
      className="relative mx-auto w-full max-w-[560px] pt-10 pb-14 sm:pt-12 sm:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[90px]" />
        <div className="absolute top-[8%] right-[6%] size-28 rounded-full border border-line/70" />
        <div className="absolute bottom-[6%] left-[2%] size-16 rounded-full border border-highlight/20" />
      </div>

      {/* Conversation panel */}
      <m.div
        {...pop(0.15)}
        className="card-sheen relative mx-auto w-[88%] overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:w-[82%]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span className="relative flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-highlight font-display text-sm font-extrabold text-white">
            A
            <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-card bg-emerald-400" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-ink">ARYA DIGITAL</p>
            <p className="truncate text-xs text-muted">New project conversation</p>
          </div>
          <span className="ml-auto flex gap-1">
            <span className="size-1.5 rounded-full bg-line" />
            <span className="size-1.5 rounded-full bg-line" />
            <span className="size-1.5 rounded-full bg-line" />
          </span>
        </div>

        <div className="space-y-3.5 px-4 py-5 sm:px-5">
          <Bubble from="client" delay={0.45}>
            Hi! I run a coaching institute and need a new website for admissions.
          </Bubble>
          <Bubble from="agency" delay={0.75}>
            Happy to help. Tell us about your courses and what you'd like students to do on the site.
          </Bubble>
          <m.div {...pop(1.05)} className="flex justify-end">
            <span className="flex items-center gap-1.5 rounded-2xl rounded-br-md border border-line bg-night/60 px-4 py-3">
              <span className="animate-pulse-soft size-1.5 rounded-full bg-highlight" />
              <span className="animate-pulse-soft size-1.5 rounded-full bg-highlight [animation-delay:200ms]" />
              <span className="animate-pulse-soft size-1.5 rounded-full bg-highlight [animation-delay:400ms]" />
            </span>
          </m.div>
        </div>

        <div className="flex items-center gap-2 border-t border-line px-4 py-3.5">
          <Paperclip className="size-4 shrink-0 text-muted" />
          <span className="flex-1 truncate rounded-full bg-night/60 px-4 py-2 text-xs text-muted/80">
            Write a message…
          </span>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-white">
            <SendHorizontal className="size-4" />
          </span>
        </div>
      </m.div>

      {/* Floating card — new enquiry */}
      <m.div {...pop(1.25)} className="absolute top-0 right-0 sm:-right-2">
        <div className="animate-float flex items-center gap-3 rounded-2xl border border-line bg-elevated/95 py-3 pr-4 pl-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent/15 text-highlight">
            <Inbox className="size-[18px]" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">New enquiry</p>
            <p className="text-[11px] text-muted">Website Design &amp; Development</p>
          </div>
        </div>
      </m.div>

      {/* Floating card — project brief */}
      <m.div {...pop(1.45)} className="absolute bottom-0 left-0 sm:-left-2">
        <div className="animate-float-slow w-[196px] rounded-2xl border border-line bg-elevated/95 p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-highlight uppercase">Project brief</p>
          <ul className="mt-3 space-y-2">
            {['Business goals', 'Pages needed', 'Enquiry form'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-[#dbe4f0]">
                <span className="flex size-4 items-center justify-center rounded-full bg-accent/20 text-highlight">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </m.div>
    </div>
  )
}
