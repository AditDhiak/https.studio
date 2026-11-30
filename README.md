# https studio — website

A one-page marketing site for a small web design studio, built with React, TypeScript and Vite.

## Run it locally

```bash
npm install     # or: pnpm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # type-check + production build into dist/
npm run preview # serve the production build
```

## Project structure

```
.
├── index.html                  # page shell, <title>, meta tags, JSON-LD, font preload
├── package.json                # scripts and dependencies
├── vite.config.ts              # Vite config (React plugin, allowed preview hosts)
├── tsconfig.json               # TypeScript settings
├── public/
│   ├── favicon.svg             # site icon
│   └── fonts/                  # self-hosted Manrope (woff2, latin + latin-ext)
└── src/
    ├── main.tsx                # app root, section order, CSS imports
    ├── style.css               # design tokens, base type, buttons, reveal animation
    ├── sections.css            # header, hero, intro, services
    ├── sections-2.css          # portfolio, process, about, care, contact, footer
    ├── responsive.css          # breakpoints (tablet, phone, small phone)
    ├── mockups.css             # the mini-sites shown inside the device frames
    └── components/
        ├── Header.tsx          # sticky header + mobile menu
        ├── Hero.tsx            # headline, actions, desktop + phone mockups
        ├── Intro.tsx           # "Good websites shouldn't cost a fortune."
        ├── Services.tsx        # three fixed-price packages
        ├── Portfolio.tsx       # three concept projects with disclaimers
        ├── Process.tsx         # Discover → Design → Refine → Launch
        ├── About.tsx           # studio story, values, process diagram
        ├── Care.tsx            # care plans ($49 / $99) + FAQ
        ├── Contact.tsx         # enquiry form, validation, success state
        ├── Footer.tsx          # navigation, contact details, wordmark
        ├── mockups.tsx         # the demo websites rendered inside the frames
        └── ui.tsx              # shared pieces: Reveal, SectionHead, frames, Logo, icons
```

## Editing the common things

| What | Where |
| --- | --- |
| Studio name / logo | `src/components/ui.tsx` (`Logo`), plus the copy in `Header`/`Footer` |
| Headline | `src/components/Hero.tsx` |
| Prices and packages | `src/components/Services.tsx` |
| Care plans | `src/components/Care.tsx` |
| Portfolio projects | `src/components/Portfolio.tsx` and `src/components/mockups.tsx` |
| Email / phone | `src/components/Contact.tsx`, `src/components/Footer.tsx`, `src/components/Header.tsx` |
| Colours and fonts | `src/style.css` (`:root` tokens) |
| Page title / SEO | `index.html` |

## Contact form

The form validates in the browser. If `VITE_CONTACT_ENDPOINT` is set, enquiries are
POSTed there as JSON. Otherwise the form opens a pre-filled email draft addressed to
the studio address in `Contact.tsx`.

To connect a form service (Formspree, Basin, your own endpoint), create a `.env` file:

```
VITE_CONTACT_ENDPOINT=https://your-form-endpoint
```

## Notes

- Fonts are self-hosted in `public/fonts`, so there are no third-party font requests.
- The portfolio items are clearly labelled as self-initiated concept projects, not client work.
- All three demo sites in `mockups.tsx` are fictional.

## Deploying

The build output is a static site in `dist/`. Any static host works — Netlify, Vercel,
Cloudflare Pages, GitHub Pages, or plain shared hosting. Build command `npm run build`,
publish directory `dist`.
