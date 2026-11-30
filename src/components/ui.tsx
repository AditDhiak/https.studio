import { useEffect, useRef, useState, type ReactNode } from 'react'

/* --------------------------------------------------------------------------
   Icons — inline, stroke-matched, no icon library
   -------------------------------------------------------------------------- */

export function Arrow({ size = 15 }: { size?: number }) {
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4l3.1 3.1 6.5-6.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Plus({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 3v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ transition: 'opacity .25s' }} opacity={open ? 0 : 1} />
      <path d="M3 9h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Lock({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="2.2" y="6" width="9.6" height="6.2" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4.6 6V4.4a2.4 2.4 0 014.8 0V6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Reveal — one shared observer, staggered through CSS variable
   -------------------------------------------------------------------------- */

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer?.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  )
  return observer
}

type RevealProps = {
  children: ReactNode
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'header' | 'figure'
  className?: string
}

export function Reveal({ children, delay = 0, as: Tag = 'div', className }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in')
      return
    }
    const obs = getObserver()
    obs.observe(el)
    return () => obs.unobserve(el)
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={className}
      data-reveal=""
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}

/* --------------------------------------------------------------------------
   Section header — shared composition, no decorative eyebrow labels
   -------------------------------------------------------------------------- */

export function SectionHead({
  index,
  title,
  aside,
  invert = false,
  id,
}: {
  index: string
  title: ReactNode
  aside?: ReactNode
  invert?: boolean
  id?: string
}) {
  return (
    <div className={`sec-head${invert ? ' sec-head--invert' : ''}`}>
      <div className="sec-head__main">
        <span className="sec-head__index mono" aria-hidden="true">
          {index}
        </span>
        <h2 className="h2" id={id}>
          {title}
        </h2>
      </div>
      {aside ? <div className="sec-head__aside">{aside}</div> : null}
    </div>
  )
}

/* --------------------------------------------------------------------------
   Browser + phone frames
   -------------------------------------------------------------------------- */

export function BrowserFrame({
  url,
  children,
  tone = 'light',
  className = '',
  label,
}: {
  url: string
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  label?: string
}) {
  return (
    <figure className={`browser browser--${tone} ${className}`} aria-label={label}>
      <div className="browser__bar">
        <span className="browser__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">
          <Lock />
          <span>{url}</span>
        </span>
        <span className="browser__bar-end" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <div className="browser__screen">{children}</div>
    </figure>
  )
}

export function PhoneFrame({
  children,
  className = '',
  label,
}: {
  children: ReactNode
  className?: string
  label?: string
}) {
  return (
    <div className={`phone ${className}`} role="img" aria-label={label}>
      <div className="phone__body">
        <span className="phone__notch" aria-hidden="true" />
        <div className="phone__screen">{children}</div>
        <span className="phone__home" aria-hidden="true" />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Small helpers
   -------------------------------------------------------------------------- */

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = () => setMatches(mq.matches)
    handler()
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])
  return matches
}

export function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className={`logo${invert ? ' logo--invert' : ''}`}>
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true" className="logo__mark">
        <rect width="64" height="64" rx="14" fill={invert ? '#F8F8F6' : '#151515'} />
        <path
          d="M18 25v9a6 6 0 0 0 12 0v-9M34 25v14M42 33.5a3.5 3.5 0 1 1 3.5 3.5"
          fill="none"
          stroke={invert ? '#151515' : '#F8F8F6'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="47" cy="45" r="3" fill="#3867FF" />
      </svg>
      <span className="logo__word">
        https<span> studio</span>
      </span>
    </span>
  )
}
