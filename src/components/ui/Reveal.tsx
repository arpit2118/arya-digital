import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { fadeUp, inView, stagger } from '../../lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'article'
}

/** Fades + lifts its content in once it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Comp = m[as]
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </Comp>
  )
}

/** Parent that staggers child `RevealItem`s. */
export function RevealGroup({
  children,
  className,
  as = 'div',
  gap = 0.08,
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'ul' | 'ol'
  gap?: number
}) {
  const Comp = m[as]
  return (
    <Comp className={className} initial="hidden" whileInView="visible" viewport={inView} variants={stagger(gap)}>
      {children}
    </Comp>
  )
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const Comp = m[as]
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  )
}
