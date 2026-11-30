import { Arrow, Check, Reveal, SectionHead } from './ui'

type Plan = {
  name: string
  price: string
  summary: string
  best: string
  pages: string
  features: string[]
  featured?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '499',
    summary: 'A clean, credible presence for a business that needs to be found and contacted.',
    best: 'Best for new businesses and single-service teams.',
    pages: 'Up to 3 pages',
    features: ['Mobile-friendly design', 'Contact form with email alerts', 'Basic on-page SEO', 'Google Business Profile setup'],
  },
  {
    name: 'Business',
    price: '799',
    summary: 'Our most popular build — a custom-designed site that sells your services properly.',
    best: 'Best for established local businesses ready to grow.',
    pages: 'Up to 5 pages',
    features: [
      'Custom design, built around your brand',
      'Lead forms routed to your inbox',
      'Google Maps + location pages',
      'SEO foundations & sitemap',
      'Photo and copy polish included',
    ],
    featured: true,
  },
  {
    name: 'Business Plus',
    price: '1,199',
    summary: 'A fuller site with room for service depth, galleries and a content system you control.',
    best: 'Best for multi-service companies with a lot to show.',
    pages: 'Up to 8 pages',
    features: [
      'Advanced individual service pages',
      'Project gallery or before-and-after sets',
      'CMS for blog & service edits',
      'Analytics dashboard setup',
      'Two rounds of revisions per page',
    ],
  },
]

export function Services({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="shell">
        <SectionHead
          index="02"
          id="services-title"
          title={
            <>
              Fixed-price websites.
              <br />
              No surprises.
            </>
          }
          aside={
            <p className="lede">
              Three clear packages. Pick the one that matches your page count — we&rsquo;ll tell you honestly if you
              need less.
            </p>
          }
        />

        <div className="plans">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80} className={`plan${plan.featured ? ' plan--featured' : ''}`}>
              <article aria-labelledby={`plan-${i}`}>
                <header className="plan__head">
                  <div className="plan__name-row">
                    <h3 className="plan__name" id={`plan-${i}`}>
                      {plan.name}
                    </h3>
                    {plan.featured && <span className="plan__flag">Most popular</span>}
                  </div>
                  <p className="plan__summary">{plan.summary}</p>
                </header>

                <div className="plan__price">
                  <span className="plan__amount">
                    <span className="plan__currency">$</span>
                    <span className="mono">{plan.price}</span>
                  </span>
                  <span className="plan__terms">
                    one-time
                    <br />
                    project fee
                  </span>
                </div>

                <p className="plan__pages">{plan.pages}</p>

                <ul className="plan__features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className="plan__check" aria-hidden="true">
                        <Check />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="plan__best">{plan.best}</p>

                <button
                  type="button"
                  className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--ghost'}`}
                  onClick={onQuote}
                >
                  Choose {plan.name} <Arrow />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <div className="services__foot">
            <div>
              <h3 className="h4">Not sure which fits?</h3>
              <p className="body-muted">
                Send us your current site and what&rsquo;s not working. We&rsquo;ll recommend the smallest package that
                does the job.
              </p>
            </div>
            <div className="services__includes">
              <span>Every package includes</span>
              <ul>
                <li>Domain help</li>
                <li>Fast hosting setup</li>
                <li>Basic training</li>
                <li>30-day fix window</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
