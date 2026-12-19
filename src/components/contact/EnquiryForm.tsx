import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Lock, MessageCircle } from 'lucide-react'
import { budgetOptions, ENQUIRY_FORM_NAME, serviceOptions } from '../../data/contact'
import { contact } from '../../data/site'
import { cn } from '../../lib/cn'
import {
  emptyEnquiry,
  enquiryFields,
  limits,
  submitEnquiry,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from '../../lib/enquiry'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const control =
  'block w-full rounded-xl border bg-night/70 px-4 text-[15px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-sm placeholder:text-muted/65 hover:border-[#33415c] focus:border-highlight focus:bg-night focus:shadow-[0_0_0_4px_rgba(59,130,246,0.18)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60'

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: ReactNode
  className?: string
  children: ReactNode
}

function Field({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-highlight">
              *
            </span>
          )}
        </label>
        {!required && <span className="text-xs text-muted">Optional</span>}
      </div>
      {children}
      <div className="flex items-start justify-between gap-3">
        {error ? (
          <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-[13px] leading-snug text-[#fca5a5]">
            <CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint}
      </div>
    </div>
  )
}

/**
 * Project enquiry form, submitted to Netlify Forms via fetch.
 * Validates on blur and on submit; never reports success unless Netlify
 * responds with a 2xx.
 */
export function EnquiryForm() {
  const uid = useId()
  const fid = (f: EnquiryField) => `${uid}-${f}`

  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [announcement, setAnnouncement] = useState('')
  const [sentName, setSentName] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const inFlight = useRef(false)
  const successRef = useRef<HTMLHeadingElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  const busy = status === 'submitting'

  function update(field: EnquiryField) {
    return (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.value
      setValues((v) => ({ ...v, [field]: value }))
      // Re-validate live once a field has been visited, so errors clear as soon as they're fixed.
      if (touched[field]) setErrors((er) => ({ ...er, [field]: validateField(field, value) }))
      if (status === 'error') setStatus('idle')
    }
  }

  function blur(field: EnquiryField) {
    return () => {
      setTouched((t) => ({ ...t, [field]: true }))
      setErrors((er) => ({ ...er, [field]: validateField(field, values[field]) }))
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (inFlight.current) return

    const found = validateEnquiry(values)
    setErrors(found)
    setTouched(Object.fromEntries(enquiryFields.map((f) => [f, true])))
    const invalid = enquiryFields.filter((f) => found[f])
    if (invalid.length) {
      setAnnouncement(
        `Please fix ${invalid.length} ${invalid.length === 1 ? 'field' : 'fields'} before sending your enquiry.`,
      )
      document.getElementById(fid(invalid[0]))?.focus()
      return
    }

    inFlight.current = true
    setStatus('submitting')
    setAnnouncement('Sending your enquiry…')
    try {
      await submitEnquiry(values, honeypot)
      setSentName(values.name.trim().split(/\s+/)[0] ?? '')
      setStatus('success')
      setAnnouncement('')
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('error')
      setAnnouncement('')
      requestAnimationFrame(() => errorRef.current?.focus())
    } finally {
      inFlight.current = false
    }
  }

  function reset() {
    setValues(emptyEnquiry)
    setErrors({})
    setTouched({})
    setHoneypot('')
    setStatus('idle')
    requestAnimationFrame(() => document.getElementById(fid('name'))?.focus())
  }

  const a11y = (f: EnquiryField) => {
    const err = touched[f] ? errors[f] : undefined
    return {
      id: fid(f),
      name: f,
      value: values[f],
      onChange: update(f),
      onBlur: blur(f),
      disabled: busy,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${fid(f)}-error` : undefined,
    }
  }
  const errorFor = (f: EnquiryField) => (touched[f] ? errors[f] : undefined)
  const tone = (f: EnquiryField) =>
    errorFor(f) ? 'border-[#f87171]/70 focus:border-[#f87171] focus:shadow-[0_0_0_4px_rgba(248,113,113,0.15)]' : 'border-line'

  if (status === 'success') {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center px-2 py-10 text-center">
        <span className="flex size-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_40px_-8px_rgba(52,211,153,0.6)]">
          <CircleCheck className="size-8" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-7 text-2xl font-bold tracking-tight text-ink focus:outline-none sm:text-[1.75rem]"
        >
          Thank you{sentName ? `, ${sentName}` : ''}. Your enquiry has been sent.
        </h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          We've received your project details. We'll review them and get in touch using the email address or phone
          number you shared.
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 min-[480px]:w-auto min-[480px]:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface/70 px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight/50 hover:bg-elevated"
          >
            Send another enquiry
          </button>
          {contact.whatsapp.href && (
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-highlight transition-colors hover:text-ink"
            >
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    )
  }

  const detailsLength = values.details.trim().length

  return (
    <form
      name={ENQUIRY_FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      onSubmit={onSubmit}
      aria-describedby={`${uid}-required-note`}
      aria-busy={busy}
    >
      <input type="hidden" name="form-name" value={ENQUIRY_FORM_NAME} />
      {/* Honeypot: hidden from people, filled in by bots. Netlify discards those submissions. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-bot`}>Leave this field empty</label>
        <input
          id={`${uid}-bot`}
          name="bot-field"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <p id={`${uid}-required-note`} className="mb-7 text-sm text-muted">
        Fields marked <span className="text-highlight">*</span> are required.
      </p>

      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field id={fid('name')} label="Full Name" required error={errorFor('name')}>
          <input
            {...a11y('name')}
            type="text"
            autoComplete="name"
            maxLength={limits.name + 20}
            placeholder="Enter your full name"
            aria-required="true"
            className={cn(control, 'h-12', tone('name'))}
          />
        </Field>

        <Field id={fid('business')} label="Business Name" error={errorFor('business')}>
          <input
            {...a11y('business')}
            type="text"
            autoComplete="organization"
            maxLength={limits.business + 20}
            placeholder="Enter your business or company name"
            className={cn(control, 'h-12', tone('business'))}
          />
        </Field>

        <Field id={fid('email')} label="Email Address" required error={errorFor('email')}>
          <input
            {...a11y('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@example.com"
            aria-required="true"
            className={cn(control, 'h-12', tone('email'))}
          />
        </Field>

        <Field id={fid('phone')} label="Phone Number" required error={errorFor('phone')}>
          <input
            {...a11y('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={limits.phone + 4}
            placeholder="+91 XXXXX XXXXX"
            aria-required="true"
            className={cn(control, 'h-12', tone('phone'))}
          />
        </Field>

        <Field id={fid('service')} label="Service Required" required error={errorFor('service')}>
          <div className="relative">
            <select
              {...a11y('service')}
              aria-required="true"
              className={cn(
                control,
                'h-12 cursor-pointer appearance-none pr-11 [&>option]:bg-card [&>option]:text-ink',
                !values.service && 'text-muted/80',
                tone('service'),
              )}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
            />
          </div>
        </Field>

        <Field id={fid('budget')} label="Estimated Budget" error={errorFor('budget')}>
          <div className="relative">
            <select
              {...a11y('budget')}
              className={cn(
                control,
                'h-12 cursor-pointer appearance-none pr-11 [&>option]:bg-card [&>option]:text-ink',
                !values.budget && 'text-muted/80',
                tone('budget'),
              )}
            >
              <option value="">Select a budget range</option>
              {budgetOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
            />
          </div>
        </Field>

        <Field
          id={fid('details')}
          label="Project Details"
          required
          error={errorFor('details')}
          className="sm:col-span-2"
          hint={
            <span
              className={cn(
                'mt-2 shrink-0 text-xs tabular-nums',
                detailsLength > limits.detailsMax ? 'text-[#fca5a5]' : 'text-muted',
              )}
            >
              <span className="sr-only">Characters used: </span>
              {detailsLength.toLocaleString('en-IN')} / {limits.detailsMax.toLocaleString('en-IN')}
            </span>
          }
        >
          <textarea
            {...a11y('details')}
            rows={6}
            placeholder="Tell us about your business, your goals, and what kind of website or digital solution you're looking for..."
            aria-required="true"
            className={cn(control, 'min-h-40 resize-y py-3.5 leading-relaxed', tone('details'))}
          />
        </Field>
      </div>

      {status === 'error' && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mt-7 flex gap-3 rounded-2xl border border-[#f87171]/40 bg-[#f87171]/[0.08] p-4 text-sm leading-relaxed text-[#fecaca] focus:outline-none"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0 text-[#f87171]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-ink">Your enquiry couldn't be sent.</p>
            <p className="mt-1 text-[#fecaca]/90">
              Something went wrong on our side or with the connection. Your details are still here, so please try
              again{contact.email.href ? ' — or reach us directly by ' : '.'}
              {contact.email.href && (
                <>
                  <a href={contact.email.href} className="font-medium text-ink underline underline-offset-4">
                    email
                  </a>
                  {contact.whatsapp.href && (
                    <>
                      {' or '}
                      <a
                        href={contact.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink underline underline-offset-4"
                      >
                        WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                  .
                </>
              )}
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold whitespace-nowrap text-white shadow-[0_0_0_1px_rgba(96,165,250,0.35),0_10px_30px_-10px_rgba(59,130,246,0.7)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#4a8df7] hover:shadow-[0_0_0_1px_rgba(147,197,253,0.5),0_18px_40px_-12px_rgba(59,130,246,0.85)] focus-visible:outline-offset-4 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0 sm:w-auto sm:text-base"
        >
          {busy ? (
            <>
              <LoaderCircle className="size-[18px] animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Project Enquiry
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
        <p className="flex items-start gap-2 text-[13px] leading-snug text-muted sm:max-w-[16rem]">
          <Lock className="mt-px size-3.5 shrink-0 text-highlight" aria-hidden="true" />
          Your information will only be used to respond to your enquiry.
        </p>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </form>
  )
}
