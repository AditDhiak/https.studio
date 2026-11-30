import { Reveal, SectionHead } from './ui'

const VALUES = [
  {
    title: 'Design that earns trust in five seconds',
    body: 'Small businesses are judged before a word is read. Clear hierarchy, real photography and confident type do more for credibility than any badge or stock illustration.',
  },
  {
    title: 'Personal service, not an account tier',
    body: 'You work directly with the designer and developer. That means faster answers, no lost context, and a site that sounds like you because we actually listened.',
  },
  {
    title: 'Affordable without being cheap',
    body: 'We keep overheads low so the price can be low. What we won’t do is cut corners on accessibility, load speed or the quality of the build — those are the parts that pay you back.',
  },
  {
    title: 'Built to be found locally',
    body: 'Structured headings, local business schema, clean service pages, fast mobile performance. The fundamentals that decide whether you show up when someone searches your trade in your city.',
  },
]

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about__grid">
          <div className="about__main">
            <SectionHead
              index="05"
              id="about-title"
              title={
                <>
                  Big agency
                  <br />
                  quality. Small
                  <br />
                  business pricing.
                </>
              }
            />
            <Reveal delay={80}>
              <div className="about__copy">
                <p className="about__lead">
                  https studio is an independent web design practice working with small businesses across the United
                  States — all of it remotely, in whatever time zone suits you.
                </p>
                <p className="body-muted">
                  We started after watching too many good local businesses get quoted a fortune for a site that looked
                  like everyone else&rsquo;s. The work here is deliberately modern — heavy type, honest content, real
                  photography, and layouts that hold together on a phone. It&rsquo;s also deliberately affordable,
                  because a website should be an investment a business can actually make.
                </p>
                <p className="body-muted">
                  Most of our clients are owner-operated: one to twenty people, no marketing department, a phone that
                  still rings. We answer it the same way.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="about__signature">
                <div className="about__avatar" aria-hidden="true">
                  <span>hs</span>
                </div>
                <div>
                  <p className="about__sig-name">The https studio team</p>
                  <p className="about__sig-role">Design &amp; development</p>
                </div>
                <a className="link-arrow about__sig-link" href="#contact">
                  Meet on a call
                </a>
              </div>
            </Reveal>
          </div>

          <div className="about__side">
            <Reveal delay={60} className="about__card">
              <h3 className="about__card-title">How we work</h3>
              <div className="about__map" aria-hidden="true">
                <svg viewBox="0 0 320 190" className="about__map-svg">
                  <rect width="320" height="190" fill="#EFEFED" />
                  <g stroke="#E1E1DC" strokeWidth="1">
                    <path d="M0 48h320M0 96h320M0 144h320M64 0v190M128 0v190M192 0v190M256 0v190" />
                  </g>
                  <path d="M52 104h216" stroke="#C9C9C4" strokeWidth="1.5" strokeDasharray="5 6" />
                  <g>
                    <circle cx="52" cy="104" r="9" fill="#3867FF" />
                    <circle cx="124" cy="104" r="9" fill="#3867FF" opacity="0.62" />
                    <circle cx="196" cy="104" r="9" fill="#3867FF" opacity="0.38" />
                    <circle cx="268" cy="104" r="9" fill="#3867FF" opacity="0.18" />
                  </g>
                  <g fill="#151515" fontSize="10" fontWeight="800" fontFamily="Manrope, sans-serif" letterSpacing="-0.2">
                    <text x="52" y="82" textAnchor="middle">01</text>
                    <text x="124" y="82" textAnchor="middle">02</text>
                    <text x="196" y="82" textAnchor="middle">03</text>
                    <text x="268" y="82" textAnchor="middle">04</text>
                  </g>
                  <g fill="#5B5B5B" fontSize="9" fontFamily="Manrope, sans-serif">
                    <text x="52" y="128" textAnchor="middle">Discover</text>
                    <text x="124" y="128" textAnchor="middle">Design</text>
                    <text x="196" y="128" textAnchor="middle">Refine</text>
                    <text x="268" y="128" textAnchor="middle">Launch</text>
                  </g>
                  <text x="160" y="163" textAnchor="middle" fill="#8A8A85" fontSize="8.5" fontFamily="Manrope, sans-serif">
                    One process, start to finish — no agencies in between
                  </text>
                </svg>
              </div>
              <ul className="about__facts">
                <li>
                  <span>Remote</span> Everything handled online, start to finish
                </li>
                <li>
                  <span>Reach</span> Clients across all 50 states
                </li>
                <li>
                  <span>Hours</span> Mon–Fri, 9am–6pm, replies same day
                </li>
              </ul>
            </Reveal>

            <Reveal delay={120} className="about__quote">
              <blockquote>
                &ldquo;A website is the only employee that works every hour of every day. It should look like you take
                your work seriously.&rdquo;
              </blockquote>
              <p className="about__quote-by">Our whole design philosophy, honestly.</p>
            </Reveal>
          </div>
        </div>

        <div className="about__values">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 60} className="value">
              <h3 className="value__title">{v.title}</h3>
              <p className="body-muted">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
