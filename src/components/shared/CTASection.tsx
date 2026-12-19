import type { ReactNode } from 'react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

interface CTALink {
  label: string
  to: string
  external?: boolean
}

interface CTASectionProps {
  id: string
  title: ReactNode
  description: ReactNode
  primary: CTALink
  secondary: CTALink
}

/** Glowing closing call-to-action panel shared across pages. */
export function CTASection({ id, title, description, primary, secondary }: CTASectionProps) {
  return (
    <section aria-labelledby={id} className="relative pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-highlight/25 bg-card px-6 py-20 text-center sm:px-12 sm:py-24 lg:py-28">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -top-1/2 left-1/2 h-[140%] w-[110%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.55),rgba(59,130,246,0.12)_55%,transparent)]" />
              <div className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-highlight to-transparent" />
              <div className="animate-float absolute top-[18%] left-[8%] hidden size-3 rounded-full bg-highlight/70 blur-[1px] md:block" />
              <div className="animate-float-slow absolute right-[10%] bottom-[22%] hidden size-2 rounded-full bg-highlight/80 md:block" />
            </div>

            <h2
              id={id}
              className="mx-auto max-w-3xl text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]"
            >
              {title}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#c3d0e2] sm:text-lg">{description}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 min-[480px]:flex-row">
              <Button to={primary.to} size="lg" arrow external={primary.external}>
                {primary.label}
              </Button>
              <Button to={secondary.to} size="lg" variant="secondary" external={secondary.external}>
                {secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
