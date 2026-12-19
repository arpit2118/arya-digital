import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contact, navLinks, routes, site, socials } from '../../data/site'
import { services } from '../../data/home'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { LinkedInIcon, WhatsAppIcon } from '../ui/SocialIcons'

const serviceLinks = [
  { label: 'Website Development', href: services[0].href },
  { label: 'Google Business Profile Optimization', href: services[1].href },
  { label: 'Local SEO', href: services[2].href },
  { label: 'Website Maintenance', href: services[3].href },
]

const socialIcon = { LinkedIn: LinkedInIcon, WhatsApp: WhatsAppIcon } as const

function ColumnTitle({ children }: { children: string }) {
  return <h3 className="mb-5 font-sans text-sm font-semibold tracking-wide text-ink">{children}</h3>
}

const contactRows = [
  { key: 'email', icon: Mail, label: 'Email', item: contact.email, external: false },
  { key: 'phone', icon: Phone, label: 'Phone', item: contact.phone, external: false },
  { key: 'whatsapp', icon: MessageCircle, label: 'WhatsApp', item: contact.whatsapp, external: true },
]

const linkClass = 'text-[15px] text-muted transition-colors duration-300 hover:text-ink'

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-night" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1.3fr_1.3fr] lg:gap-10">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo className="h-12 sm:h-14" />
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{site.tagline}</p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {socials.map((s) => {
                const Icon = socialIcon[s.name]
                const cls =
                  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300'
                return (
                  <li key={s.name}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`ARYA DIGITAL on ${s.name}`}
                        className={`${cls} hover:-translate-y-0.5 hover:border-highlight/60 hover:text-ink`}
                      >
                        <Icon className="size-[18px]" />
                      </a>
                    ) : (
                      // PLACEHOLDER: social URL not provided yet.
                      <span className={`${cls} opacity-60`} title={`${s.name} — coming soon`}>
                        <Icon className="size-[18px]" />
                        <span className="sr-only">{s.name} (link coming soon)</span>
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <ColumnTitle>Contact</ColumnTitle>
            <address className="space-y-4 not-italic">
              {contactRows.map(({ key, icon: Icon, label, item, external }) => (
                <p key={key} className="flex items-start gap-3 text-[15px] text-muted">
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-highlight" aria-hidden="true" />
                  <span className="min-w-0 break-words">
                    <span className="sr-only">{label}: </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className={linkClass}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {item.label}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    ) : (
                      item.label
                    )}
                  </span>
                </p>
              ))}
              <p className="flex items-start gap-3 text-[15px] text-muted">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-highlight" aria-hidden="true" />
                <span>{site.location}</span>
              </p>
            </address>
            <Link
              to={routes.contact}
              className="mt-6 inline-flex text-[15px] font-semibold text-highlight transition-colors hover:text-ink"
            >
              Start a conversation →
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ARYA DIGITAL. All Rights Reserved.</p>
          <p>Designed &amp; built in Greater Noida, India.</p>
        </div>
      </Container>
    </footer>
  )
}
