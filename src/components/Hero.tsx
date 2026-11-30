import { Arrow, BrowserFrame, PhoneFrame, Reveal } from './ui'
import { StudioPhone, StudioSite } from './mockups'

export function Hero({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="shell hero__inner">
        <div className="hero__copy">
          <Reveal>
            <p className="hero__label">
              <span className="hero__label-dot" aria-hidden="true" />
              Web design studio · working with businesses anywhere
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="display hero__title" id="hero-title">
              Your business
              <br />
              deserves a
              <br />
              <span className="hero__title-accent">better website.</span>
            </h1>
          </Reveal>

          <Reveal delay={130}>
            <p className="lede hero__lede">
              We create modern, affordable websites that help small businesses build trust, attract customers, and
              grow online.
            </p>
          </Reveal>

          <Reveal delay={190}>
            <div className="hero__actions">
              <a className="btn btn--dark btn--lg" href="#portfolio">
                View Our Work
                <Arrow />
              </a>
              <button type="button" className="btn btn--ghost btn--lg" onClick={onQuote}>
                Start Your Project
              </button>
            </div>
          </Reveal>

          <Reveal delay={250}>
            <dl className="hero__proof">
              <div>
                <dt>Fixed project for</dt>
                <dd className="mono">$499</dd>
              </div>
              <div>
                <dt>Typical launch</dt>
                <dd className="mono">2–4 weeks</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={140} className="hero__visual">
          <div className="hero__browser-wrap">
            <BrowserFrame url="https://https.studio" label="The https studio website, desktop view">
              <StudioSite />
            </BrowserFrame>
          </div>
          <div className="hero__phone-wrap">
            <PhoneFrame label="The same https studio website shown on a phone">
              <StudioPhone />
            </PhoneFrame>
          </div>
          <div className="hero__note" aria-hidden="true">
            <span className="hero__note-line" />
            Our own site — desktop &amp; mobile
          </div>
        </Reveal>
      </div>
    </section>
  )
}
