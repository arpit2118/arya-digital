import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { Hammer } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { routes } from '../data/site'
import { ease } from '../lib/motion'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { pagePhotos } from '../data/images'

interface PlaceholderPageProps {
  eyebrow: string
  title: string
  description: string
  metaTitle: string
  children?: ReactNode
}

/**
 * Temporary page used for routes that will be designed in later phases.
 * Keeps every nav link working without broken or empty pages.
 */
export function PlaceholderPage({ eyebrow, title, description, metaTitle, children }: PlaceholderPageProps) {
  useDocumentMeta({ title: `${metaTitle} | ARYA DIGITAL`, description })

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-36 pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-50" />
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
      </div>
      <Container className="relative">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-highlight uppercase">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-6xl">{title}</h1>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{description}</p>

          <img
            src={pagePhotos.notFound[0].src}
            alt={pagePhotos.notFound[0].alt}
            className="mx-auto mt-10 aspect-[16/9] w-full max-w-xl rounded-2xl border border-line object-cover"
          />

          <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-card px-5 py-2.5 text-sm text-muted">
            <Hammer className="size-4 text-highlight" aria-hidden="true" />
            This page is being designed and will be available in the next phase.
          </div>

          {children}

          <div className="mt-10 flex flex-col justify-center gap-3 min-[480px]:flex-row">
            <Button to={routes.home} variant="secondary">
              Back to Home
            </Button>
            <Button to={routes.contact} arrow>
              Let&apos;s Talk
            </Button>
          </div>
        </m.div>
      </Container>
    </section>
  )
}
