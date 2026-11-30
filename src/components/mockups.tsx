/* --------------------------------------------------------------------------
   Concept websites. Each is a real, scalable mini-site (em-based, container
   queried) so the mockups hold up at any size and stay crisp on retina.
   -------------------------------------------------------------------------- */

type Site = 'northpeak' | 'wilder' | 'cascade'

/* ============================== artwork ================================= */

function NorthPeakArt() {
  return (
    <svg className="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="np-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16394E" />
          <stop offset="0.62" stopColor="#2E6076" />
          <stop offset="1" stopColor="#8FB4BE" />
        </linearGradient>
        <linearGradient id="np-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#204B5C" />
          <stop offset="1" stopColor="#122F3C" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#np-sky)" />
      <circle cx="300" cy="92" r="26" fill="#F2A03D" opacity="0.92" />
      <path d="M0 208 L96 108 L168 186 L214 142 L302 224 L400 176 L400 300 L0 300Z" fill="#1B4152" />
      <path d="M0 240 L80 168 L150 232 L236 158 L330 244 L400 210 L400 300 L0 300Z" fill="url(#np-hill)" />
      {/* house */}
      <g>
        <path d="M118 222v-46l34-26 34 26v46z" fill="#F6F3EA" />
        <path d="M108 180l44-34 44 34" fill="none" stroke="#F2A03D" strokeWidth="7" strokeLinejoin="round" />
        <rect x="140" y="190" width="24" height="32" rx="1" fill="#F2A03D" />
        <rect x="172" y="192" width="18" height="15" fill="#BBD3D8" />
        <rect x="172" y="211" width="18" height="11" fill="#BBD3D8" />
      </g>
      {/* ac unit */}
      <g>
        <rect x="238" y="240" width="54" height="32" rx="3" fill="#DDE5E7" />
        <circle cx="258" cy="256" r="10" fill="#9FB4BA" />
        <circle cx="258" cy="256" r="4" fill="#DDE5E7" />
        <path d="M276 248h10M276 254h10M276 260h10" stroke="#9FB4BA" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M0 272h400" stroke="#0E2A36" strokeWidth="2" opacity="0.4" />
    </svg>
  )
}

function WilderArt() {
  return (
    <svg className="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9E7D6" />
          <stop offset="1" stopColor="#D8DCC2" />
        </linearGradient>
        <linearGradient id="wg-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3D6B4F" />
          <stop offset="1" stopColor="#24462F" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#wg-bg)" />
      <circle cx="96" cy="78" r="38" fill="#F5F1E4" opacity="0.85" />
      <path d="M0 196c58-36 96 4 148-18 46-20 74-52 124-38 48 14 78 44 128 34v126H0Z" fill="url(#wg-hill)" />
      <path d="M0 232c52-18 96 10 152-6 52-15 88-40 128-24 44 18 80 30 120 18v80H0Z" fill="#1B3724" />
      {/* path */}
      <path d="M212 300c-6-40 8-58 2-88 12-6 26-8 38-2-10 32 4 52 2 90z" fill="#D9D2B8" opacity="0.9" />
      {/* shrubs / leaves */}
      <g fill="#7FA06A">
        <circle cx="76" cy="238" r="20" />
        <circle cx="102" cy="246" r="14" />
        <circle cx="306" cy="234" r="23" />
        <circle cx="334" cy="244" r="15" />
      </g>
      <g fill="#A8C185" opacity="0.9">
        <circle cx="150" cy="254" r="11" />
        <circle cx="270" cy="260" r="9" />
      </g>
      {/* tree right */}
      <g>
        <rect x="352" y="150" width="7" height="66" fill="#3A2E22" />
        <circle cx="356" cy="140" r="34" fill="#4E7C58" />
        <circle cx="332" cy="158" r="22" fill="#5C8C63" />
        <circle cx="378" cy="160" r="20" fill="#456F4E" />
      </g>
      {/* leaves motif */}
      <g stroke="#F4F1E7" strokeWidth="2.4" fill="none" opacity="0.55">
        <path d="M40 42c18-14 40-10 44 12-20 8-38 4-44-12z" />
        <path d="M44 44l24 4" />
      </g>
    </svg>
  )
}

function CascadeArt() {
  return (
    <svg className="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0D2C30" />
          <stop offset="1" stopColor="#174248" />
        </linearGradient>
        <linearGradient id="cp-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD8D2" />
          <stop offset="1" stopColor="#3E9C9B" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#cp-bg)" />
      {/* tile grid */}
      <g stroke="#2A5C60" strokeWidth="1" opacity="0.65">
        <path d="M0 60h400M0 120h400M0 180h400M0 240h400" />
        <path d="M60 0v300M120 0v300M180 0v300M240 0v300M300 0v300M360 0v300" />
      </g>
      {/* chrome faucet */}
      <g fill="none" stroke="#D9E4E2" strokeWidth="10" strokeLinecap="round">
        <path d="M118 210V128c0-30 22-48 50-48h34" />
        <path d="M202 80v24" />
      </g>
      <rect x="182" y="100" width="40" height="16" rx="4" fill="#D9E4E2" />
      {/* water stream */}
      <path d="M202 116c8 28 2 52 0 78" stroke="url(#cp-water)" strokeWidth="9" strokeLinecap="round" />
      <circle cx="202" cy="208" r="8" fill="#8FD8D2" />
      <circle cx="222" cy="172" r="4" fill="#8FD8D2" opacity="0.8" />
      <circle cx="184" cy="186" r="3" fill="#8FD8D2" opacity="0.7" />
      {/* basin */}
      <path d="M258 146h74v26c0 26-20 42-42 42s-32-16-32-42z" fill="#D9E4E2" />
      <path d="M266 154h58v18c0 17-13 28-29 28s-29-11-29-28z" fill="#2E6A6D" />
      <circle cx="295" cy="236" r="5" fill="#FF6A3D" />
      <path d="M258 140h74" stroke="#FF6A3D" strokeWidth="4" strokeLinecap="round" />
      {/* drops badge */}
      <g>
        <path d="M78 74c14 0 22 12 22 22a22 22 0 11-44 0c0-10 8-22 22-22z" fill="#FF6A3D" opacity="0.92" />
        <path d="M70 96a8 8 0 0016 0" stroke="#0D2C30" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

const ART: Record<Site, () => React.JSX.Element> = {
  northpeak: NorthPeakArt,
  wilder: WilderArt,
  cascade: CascadeArt,
}

const SITES: Record<
  Site,
  {
    brand: string
    nav: string[]
    kicker: string
    headline: string[]
    body: string
    cta: string
    stats: [string, string][]
    sectionTitle: string
    cards: string[]
    accent: string
  }
> = {
  northpeak: {
    brand: 'NorthPeak Air',
    nav: ['Services', 'Repairs', 'Financing'],
    kicker: 'Heating & cooling, family-run',
    headline: ['Comfort you can', 'count on.'],
    body: 'Same-day AC repair and honest quotes from a family-run team.',
    cta: 'Book a service call',
    stats: [
      ['24/7', 'Emergency service'],
      ['4.9★', 'Google rating'],
    ],
    sectionTitle: 'Keep your home at the perfect temperature',
    cards: ['AC repair', 'Furnace tune-ups', 'Air quality'],
    accent: '#F2A03D',
  },
  wilder: {
    brand: 'Wilder Grounds',
    nav: ['Services', 'Our work', 'Process'],
    kicker: 'Landscape design · since 2011',
    headline: ['Gardens that', 'grow with you.'],
    body: 'Thoughtful planting, stonework and seasonal care for homes and small estates.',
    cta: 'Plan your garden',
    stats: [
      ['12 yrs', 'Growing locally'],
      ['Free', 'On-site consult'],
    ],
    sectionTitle: 'Designed for the way you live outside',
    cards: ['Garden design', 'Hardscaping', 'Seasonal care'],
    accent: '#C9D8A9',
  },
  cascade: {
    brand: 'Cascade Plumbing',
    nav: ['Services', 'Rates', 'Reviews'],
    kicker: 'Licensed plumbers · same-day',
    headline: ['Leaks fixed', 'right the', 'first time.'],
    body: 'Upfront pricing, tidy work, and plumbers who show up when they say.',
    cta: 'Get a flat-rate quote',
    stats: [
      ['90 min', 'Avg. arrival'],
      ['5 yr', 'Workmanship warranty'],
    ],
    sectionTitle: 'Straight answers for every pipe in the house',
    cards: ['Water heaters', 'Drain clearing', 'Repiping'],
    accent: '#FF6A3D',
  },
}

/* ============================== desktop mock ============================ */

export function DesktopSite({ site, compact = false }: { site: Site; compact?: boolean }) {
  const s = SITES[site]
  const Art = ART[site]

  return (
    <div className={`mock mock--${site}${compact ? ' mock--compact' : ''}`} aria-hidden="true">
      <div className="m-nav">
        <span className="m-brand">
          <span className="m-brand__dot" />
          {s.brand}
        </span>
        <span className="m-links">
          {s.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="m-navcta">{s.cta}</span>
      </div>

      <div className="m-hero">
        <div className="m-hero__copy">
          <span className="m-kicker">{s.kicker}</span>
          <h3 className="m-h1">
            {s.headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h3>
          <p className="m-body">{s.body}</p>
          <div className="m-actions">
            <span className="m-btn">{s.cta}</span>
            <span className="m-btn m-btn--ghost">See services</span>
          </div>
        </div>
        <div className="m-hero__art">
          <Art />
          <div className="m-badge">
            <span className="m-badge__num">{s.stats[0][0]}</span>
            <span className="m-badge__label">{s.stats[0][1]}</span>
          </div>
        </div>
      </div>

      <div className="m-strip">
        <span>{s.sectionTitle}</span>
        <span className="m-strip__n">{s.stats[1][0]} · {s.stats[1][1]}</span>
      </div>

      <div className="m-cards">
        {s.cards.map((c, i) => (
          <div className="m-card" key={c}>
            <span className="m-card__glyph" data-i={i} />
            <span className="m-card__title">{c}</span>
            <span className="m-card__sub">Learn more →</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================== phone mock ============================== */

export function MobileSite({ site, compact = false }: { site: Site; compact?: boolean }) {
  const s = SITES[site]
  const Art = ART[site]

  if (compact) {
    return (
      <div className={`mock mock--${site} mock--phone mock--phone-sm`} aria-hidden="true">
        <div className="m-nav m-nav--phone">
          <span className="m-brand">
            <span className="m-brand__dot" />
            {s.brand}
          </span>
          <span className="m-burger">
            <i />
            <i />
          </span>
        </div>
        <div className="m-partband">
          <Art />
          <span className="m-pbadge">
            <span>{s.stats[0][0]}</span>
            {s.stats[0][1]}
          </span>
        </div>
        <div className="m-pstack">
          <span className="m-kicker">{s.kicker}</span>
          <h3 className="m-h1">{s.headline[0]} {s.headline[1]}</h3>
          <span className="m-btn">{s.cta}</span>
          <ul>
            {s.cards.map((c) => (
              <li key={c}>
                <span>{c}</span>
                <span className="m-arrow">→</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className={`mock mock--${site} mock--phone`} aria-hidden="true">
      <div className="m-nav m-nav--phone">
        <span className="m-brand">
          <span className="m-brand__dot" />
          {s.brand}
        </span>
        <span className="m-burger">
          <i />
          <i />
        </span>
      </div>
      <div className="m-phero">
        <Art />
        <div className="m-poverlay">
          <span className="m-kicker">{s.kicker}</span>
          <h3 className="m-h1">{s.headline[0]}</h3>
          <p className="m-body">{s.body}</p>
          <span className="m-btn">{s.cta}</span>
        </div>
      </div>
      <div className="m-psection">
        <span className="m-psection__title">{s.sectionTitle}</span>
        <ul>
          {s.cards.map((c) => (
            <li key={c}>
              <span>{c}</span>
              <span className="m-arrow">→</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ------------------------- studio's own mini site (hero) ---------------- */

export function StudioSite() {
  const work: [string, string, string][] = [
    ['NorthPeak Air', 'HVAC & heating', 'a'],
    ['Wilder Grounds', 'Landscaping', 'b'],
    ['Cascade Plumbing', 'Plumbing', 'c'],
  ]
  return (
    <div className="mock mock--studio" aria-hidden="true">
      <div className="m-nav">
        <span className="m-brand">
          <span className="m-brand__dot" />
          https studio
        </span>
        <span className="m-links">
          <span>Work</span>
          <span>Services</span>
          <span>Studio</span>
        </span>
        <span className="m-navcta">Start a project</span>
      </div>
      <div className="st-hero">
        <span className="m-kicker">Web design · working everywhere</span>
        <h3 className="st-h1">
          Better websites.
          <br />
          <span>Better business.</span>
        </h3>
        <p className="st-body">
          Modern, affordable sites for small businesses that are ready to look the part.
        </p>
        <div className="st-actions">
          <span className="m-btn">Get a free quote</span>
          <span className="m-btn m-btn--ghost">View work</span>
        </div>
        <div className="st-stats">
          <div>
            <b>$499</b>
            <span>fixed project</span>
          </div>
          <div>
            <b>2–4 wks</b>
            <span>average launch</span>
          </div>
          <div>
            <b>$49/mo</b>
            <span>care plans</span>
          </div>
        </div>
        <span className="st-work__label">Recent concept work</span>
        <div className="st-work">
          {work.map(([name, sector, key]) => (
            <div className="st-work__item" key={name}>
              <span className={`st-work__art st-work__art--${key}`} />
              <span className="st-work__name">{name}</span>
              <span className="st-work__sector">{sector}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="st-foot">
        <span>Small business websites</span>
        <span>2–4 week launch</span>
        <span>Care plans from $49/mo</span>
      </div>
    </div>
  )
}

/* --------------------- studio mini site, phone variant ------------------ */

export function StudioPhone() {
  const work: [string, string, string][] = [
    ['NorthPeak Air', 'HVAC', 'a'],
    ['Wilder Grounds', 'Landscaping', 'b'],
    ['Cascade Plumbing', 'Plumbing', 'c'],
  ]
  return (
    <div className="mock mock--studio mock--phone mock--studio-phone" aria-hidden="true">
      <div className="m-nav m-nav--phone">
        <span className="m-brand">
          <span className="m-brand__dot" />
          https studio
        </span>
        <span className="m-burger">
          <i />
          <i />
        </span>
      </div>
      <div className="st-pbody">
        <span className="m-kicker">Web design · working everywhere</span>
        <h3 className="st-ph1">
          Better websites.
          <br />
          Better business.
        </h3>
        <p className="st-ptext">Modern, affordable sites for small businesses ready to look the part.</p>
        <span className="m-btn st-pbtn">Get a free quote</span>
        <div className="st-pwork">
          <span className="st-pwork__label">Concept work</span>
          <ul>
            {work.map(([name, sector, key]) => (
              <li key={name}>
                <span className={`st-pwork__chip st-pwork__chip--${key}`} />
                <span className="st-pwork__name">
                  {name}
                  <i>{sector}</i>
                </span>
                <span className="st-pwork__arrow">→</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
