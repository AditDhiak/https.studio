import { Logo } from './ui'

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  { label: 'Starter site — $499', href: '#services' },
  { label: 'Business site — $799', href: '#services' },
  { label: 'Business Plus — $1,199', href: '#services' },
  { label: 'Basic Care — $49/mo', href: '#care' },
  { label: 'Growth Care — $99/mo', href: '#care' },
]

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" aria-label="https studio — back to top">
              <Logo invert />
            </a>
            <p className="footer__desc">
              A small web design studio building modern, affordable websites for the businesses that keep things
              running.
            </p>
            <p className="footer__tagline">Better websites. Better business.</p>
          </div>

          <nav className="footer__col" aria-label="Footer navigation">
            <h2 className="footer__col-title">Studio</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href="#process">How it works</a>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Services">
            <h2 className="footer__col-title">Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2 className="footer__col-title">Contact</h2>
            <address>
              <p>
                https studio
                <br />
                Atlanta, Georgia
                <br />
                United States
              </p>
              <p className="footer__contact-links">
                <a href="mailto:hello@httpsstudio.com">hello@httpsstudio.com</a>
                <a href="tel:+14705550148">(470) 555-0148</a>
              </p>
              <p className="footer__hours">Mon–Fri · 9am–6pm</p>
            </address>
            <a className="footer__quote" href="#contact">
              Get a free quote
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__giant" aria-hidden="true">
          <span>
            https studio<span className="footer__giant-dot">.</span>
          </span>
        </div>

        <div className="footer__bottom">
          <p>© {year} https studio. All rights reserved.</p>
          <ul className="footer__legal">
            <li>
              <a href="#contact">Privacy</a>
            </li>
            <li>
              <a href="#contact">Terms</a>
            </li>
            <li>
              <a href="#contact">Accessibility</a>
            </li>
          </ul>
          <p className="footer__made">
            Independent studio, working everywhere
            <span className="footer__status" aria-hidden="true">
              <i /> Available for new projects
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
