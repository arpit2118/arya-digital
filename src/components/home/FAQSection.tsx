import { MessageCircle } from 'lucide-react'
import { faqs } from '../../data/home'
import { routes } from '../../data/site'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { FAQAccordion } from '../ui/FAQAccordion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function FAQSection() {
  return (
    <section aria-labelledby="faq-heading" className="relative py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Frequently Asked Questions."
            description="Straight answers to the questions business owners ask us most."
          />
          <Reveal delay={0.1} className="mt-8 rounded-2xl border border-line bg-card p-6">
            <MessageCircle className="size-6 text-highlight" aria-hidden="true" />
            <p className="mt-4 font-display text-lg font-semibold text-ink">Still have a question?</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Tell us about your business and we&apos;ll get back to you with clear answers.
            </p>
            <Button to={routes.contact} className="mt-5" arrow>
              Ask us anything
            </Button>
          </Reveal>
        </div>
        <Reveal>
          <FAQAccordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  )
}
