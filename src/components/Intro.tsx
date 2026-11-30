import { Check, Reveal, SectionHead } from './ui'

const PRINCIPLES = [
  {
    title: 'One flat price, agreed upfront',
    body: 'You know the full cost before we start. No hourly surprises, no change-order games, no invoices for replying to an email.',
  },
  {
    title: 'Design by a person, not a template',
    body: 'Every layout is drawn around your services, your photos and your customers — not dropped into a theme someone else is using.',
  },
  {
    title: 'You talk to the person doing the work',
    body: 'No account manager relay. You get the designer and developer in the same short email thread, for the whole project.',
  },
]

export function Intro() {
  return (
    <section className="section intro" id="why" aria-labelledby="intro-title">
      <div className="shell">
        <SectionHead
          index="01"
          id="intro-title"
          title={
            <>
              Good websites
              <br />
              shouldn&rsquo;t cost
              <br />a fortune.
            </>
          }
          aside={
            <p className="lede">
              Most small businesses are quoted five figures for a site that a studio can build in three weeks. We think
              that&rsquo;s backwards.
            </p>
          }
        />

        <div className="intro__body">
          <Reveal className="intro__statement">
            <p>
              https studio is a two-person design practice. We make professional website design accessible to the
              businesses that hold a neighbourhood together — the HVAC crews, the landscapers, the plumbers, the cafés,
              the clinics.
            </p>
            <p>
              We keep our prices low by staying small on purpose: a short client list, a tight process, and a
              preference for clean work over layers of process. What doesn&rsquo;t change is the standard. Your site
              gets the same care a national brand would pay six figures for.
            </p>
          </Reveal>

          <div className="intro__list">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} className="principle">
                <span className="principle__icon" aria-hidden="true">
                  <Check />
                </span>
                <div>
                  <h3 className="h4">{p.title}</h3>
                  <p className="body-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={80}>
          <div className="intro__band">
            <div className="intro__band-item">
              <span className="intro__band-num mono">40+</span>
              <span className="intro__band-label">small business sites shipped</span>
            </div>
            <div className="intro__band-item">
              <span className="intro__band-num mono">2–4</span>
              <span className="intro__band-label">weeks from kickoff to live</span>
            </div>
            <div className="intro__band-item">
              <span className="intro__band-num mono">1</span>
              <span className="intro__band-label">point of contact, start to finish</span>
            </div>
            <div className="intro__band-item">
              <span className="intro__band-num mono">$0</span>
              <span className="intro__band-label">extra for responsive design</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
