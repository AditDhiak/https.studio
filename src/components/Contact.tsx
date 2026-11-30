import { useRef, useState, type FormEvent } from 'react'
import { Arrow, Check, Reveal } from './ui'

type Fields = {
  name: string
  business: string
  email: string
  phone: string
  package: string
  message: string
}

const EMPTY: Fields = { name: '', business: '', email: '', phone: '', package: '', message: '' }

const PACKAGES = [
  'Not sure yet — help me choose',
  'Starter — $499',
  'Business — $799',
  'Business Plus — $1,199',
  'Care plan / something else',
]

const STEPS = ['Project details', 'What you need', 'Send it over']

export function Contact({ preselect }: { preselect?: string }) {
  const [fields, setFields] = useState<Fields>(() => ({ ...EMPTY, package: preselect ?? '' }))
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(f: Fields) {
    const next: Partial<Record<keyof Fields, string>> = {}
    if (!f.name.trim()) next.name = 'Please add your name.'
    if (!f.email.trim()) next.email = 'We need an email to reply to.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) next.email = 'That email address looks incomplete.'
    if (f.phone.trim() && f.phone.replace(/\D/g, '').length < 10) next.phone = 'Add a full 10-digit number, or leave it blank.'
    if (f.message.trim().length < 12) next.message = 'A sentence or two about your business helps us quote accurately.'
    return next
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fields),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('sent')
        return
      } catch {
        setStatus('error')
        return
      }
    }

    // No endpoint configured: hand off a fully written email draft, then confirm.
    const subject = `New project enquiry — ${fields.business || fields.name}`
    const body = [
      `Name: ${fields.name}`,
      `Business: ${fields.business || '—'}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone || '—'}`,
      `Package: ${fields.package || 'Not sure yet'}`,
      '',
      'About the project:',
      fields.message,
    ].join('\n')
    window.setTimeout(() => {
      setStatus('sent')
      window.location.href = `mailto:hello@httpsstudio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }, 500)
  }

  function reset() {
    setFields({ ...EMPTY })
    setErrors({})
    setStatus('idle')
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact__panel">
          <div className="contact__intro">
            <Reveal>
              <p className="contact__label">
                <span aria-hidden="true" /> Taking on 2 projects this month
              </p>
              <h2 className="display contact__title" id="contact-title">
                Ready to upgrade your online presence?
              </h2>
              <p className="lede contact__lede">
                Tell us a little about your business. You&rsquo;ll get a real reply from a designer within one business
                day — usually with a fixed price and a suggested start date.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <ul className="contact__assurances">
                <li>
                  <Check /> No sales calls, no obligation
                </li>
                <li>
                  <Check /> A fixed quote, not a range
                </li>
                <li>
                  <Check /> Your details stay with us
                </li>
              </ul>

              <div className="contact__direct">
                <div>
                  <p className="contact__direct-label">Prefer email?</p>
                  <a href="mailto:hello@httpsstudio.com">hello@httpsstudio.com</a>
                </div>
                <div>
                  <p className="contact__direct-label">Prefer to talk?</p>
                  <a href="tel:+14705550148">(470) 555-0148</a>
                </div>
                <div>
                  <p className="contact__direct-label">Working with</p>
                  <p className="contact__direct-value">Businesses anywhere in the US</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={60} className="contact__form-wrap">
            {status === 'sent' ? (
              <div className="form-done" role="status" aria-live="polite">
                <span className="form-done__icon" aria-hidden="true">
                  <Check size={22} />
                </span>
                <h3 className="h2">That&rsquo;s sent.</h3>
                <p className="body-muted">
                  Thanks, {fields.name.split(' ')[0] || 'there'} — your enquiry is on its way. If an email draft opened,
                  just hit send. We reply within one business day.
                </p>
                <div className="form-done__actions">
                  <a className="btn btn--primary" href="#portfolio">
                    Look at our concept work <Arrow />
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={reset}>
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
                <div className="form__head">
                  <h3 className="form__title">Start your project</h3>
                  <p className="form__sub">Takes about a minute. Three short steps.</p>
                </div>

                <ol className="form__steps" aria-hidden="true">
                  {STEPS.map((s, i) => (
                    <li key={s} className={i === 0 ? 'is-current' : undefined}>
                      <span className="mono">0{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>

                <div className="form__grid">
                  <div className="field">
                    <label htmlFor="f-name">
                      Your name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jordan Ellis"
                      value={fields.name}
                      onChange={set('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field__error" id="err-name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="f-business">Business name</label>
                    <input
                      id="f-business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      placeholder="Ellis & Sons Heating"
                      value={fields.business}
                      onChange={set('business')}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="f-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="jordan@ellisheating.com"
                      value={fields.email}
                      onChange={set('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field__error" id="err-email">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="f-phone">Phone (optional)</label>
                    <input
                      id="f-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(404) 555-0123"
                      value={fields.phone}
                      onChange={set('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && (
                      <p className="field__error" id="err-phone">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="f-package">Which package interests you?</label>
                    <div className="select-wrap">
                      <select id="f-package" name="package" value={fields.package} onChange={set('package')}>
                        <option value="">Select one (optional)</option>
                        {PACKAGES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1.5L6 6.5l5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  <div className="field field--full">
                    <label htmlFor="f-message">
                      What are you hoping to build? <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="f-message"
                      name="message"
                      rows={4}
                      placeholder="We're a 6-person plumbing company. Our current site is 9 years old and doesn't work on phones. We'd like a site that shows our services and takes quote requests."
                      value={fields.message}
                      onChange={set('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : 'msg-hint'}
                    />
                    {errors.message ? (
                      <p className="field__error" id="err-message">
                        {errors.message}
                      </p>
                    ) : (
                      <p className="field__hint" id="msg-hint">
                        A sentence or two is plenty — no jargon needed.
                      </p>
                    )}
                  </div>
                </div>

                {status === 'error' && (
                  <p className="form__error" role="alert">
                    Something went wrong on our end. Email <a href="mailto:hello@httpsstudio.com">hello@httpsstudio.com</a>{' '}
                    and we&rsquo;ll pick it up from there.
                  </p>
                )}

                <button type="submit" className="btn btn--primary btn--lg btn--block form__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : "Let's Build Your Website"}
                  {status !== 'sending' && <Arrow />}
                </button>
                <p className="form__fineprint">
                  We reply within one business day. No newsletter, no list, no follow-up sequence.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
