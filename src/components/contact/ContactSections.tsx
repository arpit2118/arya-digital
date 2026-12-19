import { m } from 'motion/react'
import { ArrowRight, Check, Mail, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import { briefTips, nextSteps } from '../../data/contact'
import { contact, routes } from '../../data/site'
import { ease } from '../../lib/motion'
import { Timeline } from '../shared/Timeline'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { LinkedInIcon } from '../ui/SocialIcons'
import { ContactHeroVisual } from './ContactHeroVisual'
import { EnquiryForm } from './EnquiryForm'

export const ENQUIRY_ANCHOR = 'enquiry'
export const enquiryHref = `${routes.contact}#${ENQUIRY_ANCHOR}`
const whatsappHref = contact.whatsapp.href ?? 'https://wa.me/917004010967'
const emailHref = contact.email.href ?? 'mailto:arpitarya326@gmail.com'

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 size-[420px] rounded-full bg-highlight/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-night" />
      </div>
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-16">
        <m.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          <m.p
            variants={heroItem}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-highlight uppercase"
          >
            <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-transparent to-highlight" />
            Let's connect
          </m.p>
          <m.h1
            id="contact-hero-heading"
            variants={heroItem}
            className="mt-6 text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink min-[390px]:text-[2.55rem] sm:text-[3.4rem] lg:text-[3.5rem] xl:text-[4rem]"
          >
            Let's Build Something <span className="text-gradient">Great Together.</span>
          </m.h1>
          <m.p variants={heroItem} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Have a project in mind or looking to strengthen your business's online presence? Let's discuss your goals
            and explore how ARYA DIGITAL can help.
          </m.p>
          <m.div variants={heroItem} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <Button to={enquiryHref} size="lg" arrow>
              Start a Project
            </Button>
            <Button to={whatsappHref} size="lg" variant="secondary" icon={MessageCircle} external>
              Chat on WhatsApp
            </Button>
          </m.div>
          <m.ul
            variants={heroItem}
            className="mt-9 flex flex-col gap-x-7 gap-y-3 text-sm text-muted min-[480px]:flex-row min-[480px]:flex-wrap"
            aria-label="Direct contact details"
          >
            <li>
              <a href={emailHref} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                <Mail className="size-4 text-highlight" aria-hidden="true" />
                <span className="sr-only">Email: </span>
                {contact.email.label}
              </a>
            </li>
            {contact.phone.href && (
              <li>
                <a href={contact.phone.href} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                  <Phone className="size-4 text-highlight" aria-hidden="true" />
                  <span className="sr-only">Call: </span>
                  {contact.phone.label}
                </a>
              </li>
            )}
          </m.ul>
        </m.div>
        <ContactHeroVisual />
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Contact methods                                                     */
/* ------------------------------------------------------------------ */

interface Method {
  icon: LucideIcon | typeof LinkedInIcon
  title: string
  value?: { label: string; href: string }
  description: string
  cta: { label: string; href: string; external: boolean }
}

const methods: Method[] = [
  {
    icon: Mail,
    title: 'Email Us',
    value: { label: contact.email.label, href: emailHref },
    description: 'Send us your project details or questions.',
    cta: { label: 'Send an Email', href: emailHref, external: false },
  },
  {
    icon: MessageCircle,
    title: 'Call or WhatsApp',
    value: { label: contact.phone.label, href: contact.phone.href ?? 'tel:+917004010967' },
    description: "Let's discuss your project directly.",
    cta: { label: 'Chat on WhatsApp', href: whatsappHref, external: true },
  },
  {
    icon: LinkedInIcon,
    title: 'Connect on LinkedIn',
    description: "Let's connect professionally and stay in touch.",
    cta: { label: 'Visit LinkedIn Profile', href: contact.linkedin.href, external: true },
  },
]

function MethodCard({ icon: Icon, title, value, description, cta }: Method) {
  return (
    <article className="card-sheen group relative flex h-full flex-col rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-highlight/40 hover:shadow-[0_30px_60px_-30px_rgba(59,130,246,0.45)] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-highlight/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span className="flex size-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-highlight transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
        <Icon className="size-[22px]" aria-hidden="true" />
      </span>
      <h3 className="mt-7 text-xl font-semibold tracking-tight text-ink">{title}</h3>
      {value && (
        <a
          href={value.href}
          className="mt-2 inline-block w-fit text-[15px] font-medium break-all text-highlight transition-colors hover:text-ink"
          {...(value.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {value.label}
          {value.href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      )}
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
      <div className="mt-auto pt-8">
        <a
          href={cta.href}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-5 text-sm font-semibold text-ink transition-all duration-300 group-hover:border-highlight/50 hover:bg-elevated sm:w-auto"
          {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {cta.label}
          {cta.external && <span className="sr-only"> (opens in a new tab)</span>}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  )
}

export function ContactMethods() {
  return (
    <section aria-labelledby="contact-methods-heading" className="relative pb-24 sm:pb-32">
      <Container>
        <SectionHeading
          id="contact-methods-heading"
          align="center"
          title="We'd Love to Hear From You."
          description="Choose the way that works best for you. Whether you have a quick question or a detailed project requirement, we're here to help."
        />
        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6" gap={0.12}>
          {methods.map((method) => (
            <RevealItem as="li" key={method.title}>
              <MethodCard {...method} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Enquiry                                                             */
/* ------------------------------------------------------------------ */

export function EnquirySection() {
  return (
    <section
      id={ENQUIRY_ANCHOR}
      aria-labelledby="enquiry-heading"
      className="relative scroll-mt-16 overflow-hidden border-y border-line bg-surface py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-10%] size-[520px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="bg-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_60%)]" />
      </div>
      <Container className="relative grid gap-12 xl:grid-cols-[0.74fr_1.26fr] xl:gap-16">
        <SectionHeading
          id="enquiry-heading"
          eyebrow="Project enquiry"
          title="Tell Us About Your Project."
          description="Share a few details about your business and what you're looking to achieve. We'll use this information to understand your requirements."
          className="xl:col-start-1 xl:row-start-1"
        />

        <Reveal className="xl:col-start-2 xl:row-span-2 xl:row-start-1" delay={0.1}>
          <div className="card-sheen relative rounded-[1.75rem] border border-line bg-card p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] min-[390px]:p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-highlight/70 to-transparent"
            />
            <EnquiryForm />
          </div>
        </Reveal>

        <Reveal className="xl:col-start-1 xl:row-start-2 xl:self-start" delay={0.15}>
          <div className="rounded-3xl border border-line bg-card/60 p-7">
            <h3 className="text-base font-semibold text-ink">Helpful things to include</h3>
            <ul className="mt-5 grid gap-3.5 md:grid-cols-2 md:gap-x-8 xl:grid-cols-1">
              {briefTips.map((tip) => (
                <li key={tip} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-highlight">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-6 text-sm leading-relaxed text-muted">
              Not sure about the details yet? That's completely fine — share what you know and we'll work out the
              rest together.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* What happens next                                                   */
/* ------------------------------------------------------------------ */

export function NextSteps() {
  return (
    <section aria-labelledby="next-steps-heading" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="next-steps-heading"
          eyebrow="After you get in touch"
          align="center"
          title="What Happens Next?"
          description="A simple, clear process from your first message to a plan for your project."
        />
        <Timeline steps={nextSteps} columns={3} on="night" className="mx-auto mt-16 max-w-5xl sm:mt-20" />
      </Container>
    </section>
  )
}
