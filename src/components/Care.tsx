import { useState } from 'react'
import { Arrow, Check, Plus, Reveal, SectionHead } from './ui'

const PLANS = [
  {
    name: 'Basic Care',
    price: '49',
    tagline: 'Keep the lights on.',
    best: 'For brochure sites that rarely change.',
    features: [
      'Managed hosting & SSL',
      'Monthly software & security updates',
      'Uptime monitoring with alerts',
      'Daily backups, 30-day retention',
      '1 content edit per month (30 min)',
      'Email support, 2 business days',
    ],
    limits: 'Up to 5 pages · excludes new page builds',
  },
  {
    name: 'Growth Care',
    price: '99',
    tagline: 'Keep it growing.',
    best: 'For businesses actively chasing leads.',
    features: [
      'Everything in Basic Care',
      'Up to 3 content edits per month (2 hrs)',
      'Monthly performance & uptime report',
      'Form and spam monitoring',
      'Quarterly analytics review call',
      'Priority support, 1 business day',
    ],
    limits: 'Up to 8 pages · new pages billed at $150 each',
    featured: true,
  },
]

const FAQ = [
  {
    q: 'Is a care plan required?',
    a: 'No. You own the site and can host it anywhere. We recommend a plan because WordPress and plugin updates are where most small business sites break, but it’s your call — and we’ll set up the site so it can run without us.',
  },
  {
    q: 'What counts as a content edit?',
    a: 'Text changes, swapping photos, updating hours, adding a team member or a new service to an existing page. A full new page, a redesign or a new feature is quoted separately before we start, always at a fixed price.',
  },
  {
    q: 'How do the monthly hours work?',
    a: 'They reset each month and don’t roll over. If a request will exceed your allowance, we tell you before doing the work and quote the overage. We don’t bill surprise hours.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes, month to month with 30 days’ notice. No annual lock-in and no cancellation fee. You keep the site, the domain and the files.',
  },
]

export function Care() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section care" id="care" aria-labelledby="care-title">
      <div className="shell">
        <SectionHead
          index="06"
          id="care-title"
          title={
            <>
              A website needs
              <br />
              looking after.
            </>
          }
          aside={
            <p className="lede">
              Launch day isn&rsquo;t the finish line. Care plans keep your site fast, secure and current &mdash; with
              clearly defined limits, so nobody is guessing.
            </p>
          }
        />

        <div className="care__grid">
          <div className="care__plans">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 80} className={`care-plan${p.featured ? ' care-plan--featured' : ''}`}>
                <div className="care-plan__head">
                  <div>
                    <h3 className="care-plan__name">{p.name}</h3>
                    <p className="care-plan__tagline">{p.tagline}</p>
                  </div>
                  {p.featured && <span className="care-plan__flag">Recommended</span>}
                </div>
                <p className="care-plan__price">
                  <span className="mono">${p.price}</span>
                  <span className="care-plan__per">/month</span>
                </p>
                <p className="care-plan__best">{p.best}</p>
                <ul className="care-plan__features">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="plan__check" aria-hidden="true">
                        <Check />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="care-plan__limits">
                  <span>Service limit</span>
                  {p.limits}
                </p>
                <a className={`btn btn--block ${p.featured ? 'btn--primary' : 'btn--ghost'}`} href="#contact">
                  Add {p.name} <Arrow />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100} className="care__aside">
            <div className="care__aside-card">
              <h3 className="h4">What happens without care</h3>
              <ul className="care__risks">
                <li>
                  <span className="care__risk-num mono">01</span>
                  <span>Outdated plugins become the most common way small sites get hacked.</span>
                </li>
                <li>
                  <span className="care__risk-num mono">02</span>
                  <span>Slow, bloated pages quietly cost you mobile visitors and search ranking.</span>
                </li>
                <li>
                  <span className="care__risk-num mono">03</span>
                  <span>Expired SSL shows a browser warning instead of your homepage.</span>
                </li>
              </ul>
              <p className="care__aside-foot">
                Care plans include hosting, updates and backups — so the first time something breaks, it isn&rsquo;t
                your problem to diagnose.
              </p>
            </div>

            <div className="faq">
              <h3 className="faq__title">Care plan questions</h3>
              <div className="faq__list">
                {FAQ.map((item, i) => {
                  const isOpen = open === i
                  return (
                    <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                      <h4>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${i}`}
                          id={`faq-btn-${i}`}
                          onClick={() => setOpen(isOpen ? null : i)}
                        >
                          <span>{item.q}</span>
                          <Plus open={isOpen} />
                        </button>
                      </h4>
                      <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="faq__panel">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
