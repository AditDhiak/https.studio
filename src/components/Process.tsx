import { Reveal, SectionHead } from './ui'

const STEPS = [
  {
    n: '01',
    title: 'Discover',
    time: 'Week 1 · 45-minute call',
    body: 'We start with a conversation, not a questionnaire. What you sell, who calls you, what your competitors get wrong, and what a good month looks like. You leave with a written scope and a fixed price.',
    deliverables: ['Goals & audience notes', 'Sitemap', 'Fixed quote'],
  },
  {
    n: '02',
    title: 'Design',
    time: 'Weeks 1–2',
    body: 'We design the home page first, in a real browser — not a mood board. You see actual typography, spacing and photography decisions you can react to, plus the mobile version at the same time.',
    deliverables: ['Home page design', 'Mobile layouts', 'Type & colour system'],
  },
  {
    n: '03',
    title: 'Refine',
    time: 'Weeks 2–3',
    body: 'Two structured revision rounds. You mark up what you want changed, we make it, and we build the remaining pages from the approved direction. Copy polish and image cropping are part of this step.',
    deliverables: ['Remaining page designs', 'Copy polish', 'Two revision rounds'],
  },
  {
    n: '04',
    title: 'Launch',
    time: 'Week 4',
    body: 'We build it for real, test it on phones, tablets and the browsers your customers actually use, then connect your domain. You get a short walkthrough video and 30 days of free fixes.',
    deliverables: ['Responsive build', 'Domain & hosting setup', 'Training + 30-day support'],
  },
]

export function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="shell">
        <SectionHead
          index="04"
          id="process-title"
          invert
          title={
            <>
              From first call
              <br />
              to live site in
              <br />
              four steps.
            </>
          }
          aside={
            <p className="lede process__lede">
              No mystery, no twelve-stage agency funnel. Here&rsquo;s exactly what happens after you say yes — and
              roughly when.
            </p>
          }
        />

        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="step">
              <div className="step__top">
                <span className="step__num mono">{s.n}</span>
                <span className="step__time">{s.time}</span>
              </div>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__body">{s.body}</p>
              <ul className="step__deliverables">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="process__foot">
            <span className="process__foot-mark" aria-hidden="true" />
            Most projects finish in <strong>2–4 weeks</strong>. We take on two at a time, so your project never sits in
            a queue.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
