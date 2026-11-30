import { useState } from 'react'
import { Arrow, BrowserFrame, PhoneFrame, Reveal, SectionHead } from './ui'
import { DesktopSite, MobileSite } from './mockups'

type Project = {
  id: 'northpeak' | 'wilder' | 'cascade'
  client: string
  sector: string
  headline: string
  scope: string[]
  url: string
  blurb: string
  palette: string[]
  type: string
}

const PROJECTS: Project[] = [
  {
    id: 'northpeak',
    client: 'NorthPeak Air',
    sector: 'HVAC & heating',
    headline: 'Emergency calls, answered before the phone rings.',
    scope: ['5-page site', 'Service booking', 'Local SEO'],
    url: 'northpeakair.com',
    blurb:
      'A month-of-July site for a family-run HVAC crew: 24/7 emergency banner, flat-rate service cards and a booking form that texts the dispatcher.',
    palette: ['#0E2631', '#2E6076', '#F2A03D'],
    type: 'Trust-first, high-contrast service design',
  },
  {
    id: 'wilder',
    client: 'Wilder Grounds',
    sector: 'Landscape design',
    headline: 'A portfolio that feels like walking the property.',
    scope: ['6-page site', 'Project gallery', 'CMS'],
    url: 'wildergrounds.com',
    blurb:
      'Muted, garden-led art direction with generous photography, a seasonal care calendar and a consultation form tied to neighbourhood.',
    palette: ['#F2EFE2', '#3D6B4F', '#C9D8A9'],
    type: 'Editorial layout, image-led storytelling',
  },
  {
    id: 'cascade',
    client: 'Cascade Plumbing',
    sector: 'Plumbing & drains',
    headline: 'Prices on the page, so nobody has to ask twice.',
    scope: ['7-page site', 'Flat-rate menu', 'Reviews feed'],
    url: 'cascadeplumbing.com',
    blurb:
      'Dark-teal, tile-inspired identity with a flat-rate price table, licensed-plumber badges and a 90-minute arrival promise up top.',
    palette: ['#0B262A', '#3E9C9B', '#FF6A3D'],
    type: 'Bold utility brand with a price-forward layout',
  },
]

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [noteOpen, setNoteOpen] = useState(false)
  const flip = index % 2 === 1

  return (
    <Reveal as="article" className={`project${flip ? ' project--flip' : ''}`}>
      <div className="project__stage">
        <div className="project__stage-grid" aria-hidden="true" />
        <span className="project__concept" aria-hidden="true">
          Concept
        </span>
        <div className="project__desktop" style={{ width: "100%" }}>
          <BrowserFrame url={`https://${p.url}`} label={`${p.client} concept website, desktop view`}>
            <DesktopSite site={p.id} />
          </BrowserFrame>
        </div>
        <div className="project__phone">
          <PhoneFrame label={`${p.client} concept website, mobile view`}>
            <MobileSite site={p.id} />
          </PhoneFrame>
        </div>
      </div>

      <div className="project__info">
        <div className="project__meta">
          <span className="project__client">{p.client}</span>
          <span className="project__sector">{p.sector}</span>
          <span className="project__tag">Concept project</span>
        </div>
        <h3 className="project__headline">{p.headline}</h3>
        <p className="body-muted project__blurb">{p.blurb}</p>

        <dl className="project__specs">
          <div>
            <dt>Scope</dt>
            <dd>{p.scope.join(' · ')}</dd>
          </div>
          <div>
            <dt>Direction</dt>
            <dd>{p.type}</dd>
          </div>
          <div>
            <dt>Palette</dt>
            <dd>
              <span className="swatches">
                {p.palette.map((c) => (
                  <i key={c} style={{ background: c }} title={c} aria-hidden="true" />
                ))}
              </span>
            </dd>
          </div>
        </dl>

        <div className="project__disclaimer">
          <button
            type="button"
            className="project__disclaimer-toggle"
            aria-expanded={noteOpen}
            onClick={() => setNoteOpen((v) => !v)}
          >
            <span className="project__disclaimer-dot" aria-hidden="true" />
            What is a concept project?
          </button>
          {noteOpen && (
            <p className="project__disclaimer-body">
              {p.client} is a fictional company created to demonstrate our design approach. This is not real client
              work, and the business listed does not exist. We build the same kind of site for real companies — see{' '}
              <a href="#contact">how to start</a>.
            </p>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export function Portfolio({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="section portfolio" id="portfolio" aria-labelledby="portfolio-title">
      <div className="shell">
        <SectionHead
          index="03"
          id="portfolio-title"
          title={
            <>
              Three trades.
              <br />
              Three ways to
              <br />
              earn the click.
            </>
          }
          aside={
            <div>
              <p className="lede">
                Concept work for the businesses we build for most. Each one starts from the same question: what does a
                customer need to see before they call?
              </p>
              <p className="body-muted portfolio__note">
                <span className="portfolio__note-mark">i</span>
                These are self-initiated concept projects, not paid client work.
              </p>
            </div>
          }
        />

        <div className="projects">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>

        <Reveal>
          <div className="portfolio__cta">
            <div>
              <h3 className="h2 portfolio__cta-title">Your industry isn&rsquo;t on this list?</h3>
              <p className="lede">It doesn&rsquo;t need to be. The process is the same for a bakery, a dentist or a roofing crew.</p>
            </div>
            <button type="button" className="btn btn--dark btn--lg" onClick={onQuote}>
              Get a Free Quote <Arrow />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
