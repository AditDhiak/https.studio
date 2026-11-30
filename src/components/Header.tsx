import { useEffect, useState } from 'react'
import { Arrow, Logo } from './ui'

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Header({ onQuote }: { onQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="shell site-header__inner">
        <a href="#top" className="site-header__brand" aria-label="https studio — home" onClick={() => setOpen(false)}>
          <Logo />
          <span className="site-header__status" aria-hidden="true">
            <i /> Taking on new projects
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? 'page' : undefined}
                  className={active === item.href ? 'is-active' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__phone" href="tel:+14705550148">
            (470) 555-0148
          </a>
          <button type="button" className="btn btn--primary site-header__cta" onClick={onQuote}>
            Get a Free Quote
            <Arrow />
          </button>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="shell" aria-label="Mobile">
          <ul>
            {NAV.map((item, i) => (
              <li key={item.href} style={{ '--i': i } as React.CSSProperties}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  <span className="mobile-menu__num mono">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__foot">
            <button
              type="button"
              className="btn btn--primary btn--lg btn--block"
              onClick={() => {
                setOpen(false)
                onQuote()
              }}
            >
              Get a Free Quote <Arrow />
            </button>
            <a className="mobile-menu__call" href="tel:+14705550148">
              Call (470) 555-0148
            </a>
            <span className="mobile-menu__meta">Mon–Fri · 9am–6pm · replies in one business day</span>
          </div>
        </nav>
      </div>
    </>
  )
}
