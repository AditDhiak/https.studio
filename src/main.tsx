import { StrictMode, useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import './mockups.css'
import './sections.css'
import './sections-2.css'
import './responsive.css'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Services } from './components/Services'
import { Portfolio } from './components/Portfolio'
import { Process } from './components/Process'
import { About } from './components/About'
import { Care } from './components/Care'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  const [quoteNote, setQuoteNote] = useState<string | undefined>()

  const goToQuote = useCallback(() => {
    setQuoteNote(undefined)
    const el = document.getElementById('contact')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 700)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('package')) setQuoteNote(params.get('package') ?? undefined)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onQuote={goToQuote} />
      <main id="main">
        <Hero onQuote={goToQuote} />
        <Intro />
        <Services onQuote={goToQuote} />
        <Portfolio onQuote={goToQuote} />
        <Process />
        <About />
        <Care />
        <Contact preselect={quoteNote} />
      </main>
      <Footer />
    </>
  )
}

const root = document.getElementById('root')

if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
