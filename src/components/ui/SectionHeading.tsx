import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', id, className }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-highlight uppercase',
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-highlight" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.85rem]"
      >
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  )
}
