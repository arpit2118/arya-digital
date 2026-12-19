import { useId, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Plus } from 'lucide-react'
import type { FAQ } from '../../data/home'
import { cn } from '../../lib/cn'
import { ease } from '../../lib/motion'

interface FAQAccordionProps {
  items: FAQ[]
  /** Index open on first render; -1 for none. */
  defaultOpen?: number
}

export function FAQAccordion({ items, defaultOpen = 0 }: FAQAccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i
        const buttonId = `${baseId}-q-${i}`
        const panelId = `${baseId}-a-${i}`
        return (
          <div
            key={item.question}
            className={cn(
              'rounded-2xl border bg-card transition-colors duration-500',
              isOpen ? 'border-accent/50 shadow-[0_20px_50px_-30px_rgba(59,130,246,0.5)]' : 'border-line hover:bg-elevated/60',
            )}
          >
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-base font-semibold text-ink sm:px-7 sm:py-6 sm:text-[17px]"
              >
                {item.question}
                <span
                  className={cn(
                    'inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500',
                    isOpen ? 'rotate-45 border-accent bg-accent text-white' : 'border-line text-highlight',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted sm:px-7 sm:pr-20 sm:text-base">
                    {item.answer}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
