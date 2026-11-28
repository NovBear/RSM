# R.S.M. Roofing Bristol — premium website redesign

A complete redesign and build for **R.S.M. Roofing Bristol**, a real roofing contractor based in
Stoke Gifford, Bristol (BS34 8AP). Built with **React 19 + TypeScript + Tailwind CSS v4**, with every
route pre-rendered to static HTML at build time for SEO and first paint.

---

## 1. Running it

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build (client bundle → SSR bundle → pre-render → sitemap/robots):

```bash
npm run build
npm run serve    # http://localhost:4173  (serves ./dist with clean URLs)
```

`npm run build` runs three steps:

1. `vite build` — client bundle into `dist/`
2. `vite build --config vite.ssr.config.ts` — Node bundle into `dist-ssr/`
3. `node scripts/seo.mjs` — renders **every route** with `react-dom/server`, injects the HTML into
   `dist/<route>/index.html` with route-specific `<title>`, description, canonical, Open Graph and
   JSON-LD, then writes `sitemap.xml`, `robots.txt` and `404.html`.

---

## 2. Form delivery — the one thing you need to configure

The quote form is fully built (validation, loading state, success/error states, honeypot spam trap,
optional photo upload). It will **not** pretend to deliver anything it cannot.

| Env var | What it does |
| --- | --- |
| `VITE_FORMSPREE_ID` | Posts to `https://formspree.io/f/<id>` — enquiries (and the photo, on plans that allow attachments) are emailed to you. |
| `VITE_FORM_ENDPOINT` | Any endpoint accepting `multipart/form-data` (Netlify Forms, Cloudflare Worker, your own API). |

Copy `.env.example` → `.env`, add your id, rebuild.

**If neither is set** the form composes a pre-filled email to `rsmroofingbristol@outlook.com` in the
visitor's mail client and shows a hand-off panel with the submitted details — a real, working route to
the business rather than a fake success screen. A small amber "Developer note" explains the
configuration in that state and disappears the moment an endpoint is set.

---

## 3. Project structure

```
src/
├── App.tsx                     routes, scroll restoration, reveal controller
├── main.tsx                    hydrate (pre-rendered) or mount (dev)
├── entry-server.tsx            SSR entry used by the pre-render script
├── index.css                   Tailwind v4 theme, fonts, utilities, motion
├── data/                       ← all content, traceable to the business
│   ├── site.ts                 NAP, hours, service areas, platforms, brands
│   ├── services.ts             12 services + detail-page copy & FAQs
│   ├── reviews.ts              genuine Google / Checkatrade reviews
│   ├── projects.ts             gallery items (genuine vs. labelled stock)
│   └── faqs.ts                 23 FAQs in 7 categories
├── lib/
│   ├── seo.ts                  route head management + JSON-LD injection
│   ├── schema.ts               RoofingContractor / Service / FAQPage schema
│   └── hooks.ts                scroll reveal, scroll lock, reduced-motion
├── components/
│   ├── layout/                 Header (mega-menu, mobile drawer), Footer, MobileCTA
│   ├── sections/               Hero, TrustStrip, Intro, ServicesGrid, WhyChoose,
│   │                           ManufacturerStrip, ProjectsShowcase, Testimonials,
│   │                           GuaranteeBand, ServiceArea, FinalCTA, FAQAccordion,
│   │                           PageHero
│   ├── ui/                     Button, Img, Logo, SectionHeading, BeforeAfter,
│   │                           Lightbox, icons
│   └── forms/QuoteForm.tsx     the conversion centrepiece
└── pages/                      12 routes
```

---

## 4. Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, trust strip, intro, 12 services, why-us, brands, projects + before/after, reviews, FAQs, guarantee, service area, final CTA |
| `/services` | All services + links to detail pages |
| `/services/roof-repairs` | Roof Repairs (detail page) |
| `/services/roof-replacement` | Roof Replacement (detail page) |
| `/services/flat-roofing` | Flat Roofing (detail page) |
| `/services/fascias-soffits-gutters` | Fascias, Soffits & Gutters (detail page) |
| `/services/specialist-leadwork` | Specialist Leadwork (detail page) |
| `/our-work` | Filterable portfolio, lightbox, before/after slider |
| `/about` | Company, approach, insurance, brands |
| `/reviews` | Platform scores + every review, with source links |
| `/faqs` | 23 FAQs, filterable by category |
| `/contact` | Contact channels, quote form, address, map, hours |
| `/quote` | Dedicated conversion page |
| `/privacy` | Privacy & cookie policy |
| `/sitemap` | Human-readable sitemap |
| `*` | Branded 404 |

---

## 5. Where every fact comes from

Nothing in this build is invented. Content sources:

- **rsmroofingbristol.com** — business description, service list, service-page copy (rewritten), opening
  hours, payment terms, insurance statement, "up to 15 years" guarantee wording, 37 BS postcodes,
  North Somerset / South Gloucestershire coverage, all customer reviews.
- **Company-supplied details** — Harding Road / Stoke Gifford / Bristol BS34 8AP, 07568 911 656,
  rsmroofingbristol@outlook.com, WhatsApp number, no-deposit / pay-on-completion terms.
- **Original site assets reused** — the official logo (both colourways derived from the published
  logo file), the favicon, the five manufacturer logos, the Yell / Checkatrade / Google review badges,
  and the genuine job photographs (re-roof before/during/after, flat roof, lead valley, re-roof in progress).

### Claims handled carefully

- **Guarantee:** always "advertised **up to** 15 years, terms depend on the work undertaken and are
  confirmed in writing" — never a blanket 15-year promise.
- **Reviews:** reproduced verbatim with names and dates as published, with links to Google, Checkatrade
  and Yell. Platform scores are shown with the caveat that they are as-displayed at publication.
- **No review schema / aggregateRating** markup is emitted (the reviews live on third-party platforms).
- **Manufacturer logos:** framed as brands worked with, with an explicit note that this does not imply
  accreditation, certification or partnership.
- **Photography:** genuine company photos are used wherever they exist and are never mislabelled. Where
  a category has no company photo yet, a **CC0 (public-domain) reference image** is used and labelled
  both in the UI ("Reference image") and in the gallery caption. Full credits:

  | Asset | Source | Licence | Author |
  | --- | --- | --- | --- |
  | `service-roof-repairs` | Wikimedia Commons *Roofing 003* | CC0 | Jeuwre |
  | `service-chimney` | Rawpixel (CC0 collection) | CC0 | — |
  | `service-roofline` | Rawpixel (CC0 collection) | CC0 | — |
  | `service-velux` | StockSnap *Tile Roof* | CC0 | — |
  | `service-tiling` | Rawpixel (CC0 collection) | CC0 | — |
  | `service-flat-membrane` | Wikimedia Commons *Bituminous waterproofing on flat roof 4* | CC0 | W.carter |
  | `service-storm` | Wikimedia Commons *Broken red roof tiles 3* | CC0 | W.carter |
  | `service-rendering` | Wikimedia Commons *Grey rough scrapped finish plaster…* | CC0 | Sisters.seamless |
  | `team-roofer` | Rawpixel (CC0 collection) | CC0 | — |

  These are temporary placeholders to be swapped for the company's own photography — the `credit`
  field in `src/data/projects.ts` and the image pipeline in `scripts/build-assets.py` make that a
  one-line change per image.

---

## 6. Design system

| Token | Value | Use |
| --- | --- | --- |
| Midnight navy | `#142331` | Dark sections, body text, footer |
| Slate blue | `#24394A` | Hover states, secondary dark surfaces |
| Warm ivory | `#F5F3EE` | Page background |
| Burnt orange | `#D97736` | Primary CTAs, eyebrow labels, accents |
| White | `#FFFFFF` | Cards, contrast surfaces |
| Teal (from logo) | `#2F949B` | Small accents, success states |

Type: **Manrope** (display, 750 weight, tight tracking) + **Inter** (body) — both self-hosted as
subset WOFF2 in `/public/fonts` (no Google Fonts request at runtime). Layout is built on an 8-point
spacing rhythm, generous section padding (56–112px), square-ish 2px radii and hairline 1px rules rather
than rounded cards.

Motion: `cubic-bezier(0.22, 1, 0.36, 1)` throughout; hero ken-burns + staggered rise, scroll-reveal
with a scroll-sweep fallback so nothing can stay invisible, mask reveals on images, 1.2–1.4s image
zooms on hover, marquee-free logo row. Everything is disabled under `prefers-reduced-motion: reduce`.

---

## 7. Accessibility & performance notes

- Semantic landmarks, skip link, one `<h1>` per page, ordered heading hierarchy.
- Every form field has a visible `<label>`; errors use `role="alert"` and `aria-describedby`;
  invalid fields set `aria-invalid`.
- Lightbox and drawers are `role="dialog"` with `aria-modal`, Escape to close, arrow-key navigation;
  the before/after control is a real `role="slider"` with keyboard support.
- Visible focus rings on all interactive elements; touch targets ≥40px.
- Images: WebP + JPEG `<picture>` with `srcset`, lazy below the fold, hero preloaded with
  `fetchpriority="high"`, explicit dimensions to prevent layout shift.
- Fonts preloaded, CSS ~13.7 kB gzipped, JS ~137 kB gzipped (React + router + icons + app).

## 8. QA performed

`scripts/audit.py` and `scripts/interaction-test.py` (Playwright) were run against the production
build:

- 12 routes × desktop / tablet / laptop / mobile: **no horizontal overflow, no broken images, no
  console errors** (the only 404 is the intentional 404-page test).
- 25/25 interaction checks pass: form validation, real submission hand-off, gallery filters, lightbox
  open/close/keys, before/after keyboard control, FAQ accordion, sticky header condense, mega-menu,
  mobile drawer open/expand/navigate/close, fixed mobile CTA, tel/mailto/WhatsApp hrefs, every internal
  link resolving, per-route canonical + JSON-LD.

Re-run them any time with the server running:

```bash
python3 scripts/audit.py            # screenshots into ./audit + overflow/broken-image report
python3 scripts/interaction-test.py # behavioural checks
```

---

## 9. Deploying from GitHub to Vercel

This folder is a complete source repo — `vercel.json` at the root tells Vercel how to build it,
so there is nothing to fill in on the Vercel side.

### Push it to GitHub

```bash
cd rsm-roofing
git init                                   # already done if you received this as a repo
git add -A
git commit -m "R.S.M. Roofing Bristol website"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

`node_modules/`, `dist/`, `audit/` and `.env` are already git-ignored — 192 files, ~17 MB
(almost all of it images in `public/images` and `public/brand`).

### Connect it

1. **vercel.com/new** → **Import Git Repository** → pick the repo → **Import**
2. Vercel reads `vercel.json`, so the settings are already right:
   - Framework: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add environment variables under **Settings → Environment Variables** (all optional, see §2):
   - `VITE_FORMSPREE_ID` or `VITE_FORM_ENDPOINT` — makes the quote form deliver
   - `VITE_SITE_URL` — canonical/OG host, e.g. `https://rsmroofingbristol.com`.
     Set this to your `*.vercel.app` URL if you are demoing before DNS is pointed.
4. Deploy. Every push to `main` redeploys automatically; pull requests get preview URLs.

### Why the build works on Vercel

`npm run build` runs four steps (client bundle → SSR bundle → pre-render → sitemap), and each
page is written to its own folder (`dist/contact/index.html`). `cleanUrls: true` serves those at
`/contact`, which is exactly how the internal links are written, so there are no redirect hops.

### CI

`.github/workflows/ci.yml` runs `npm ci && npm run build` on every push and pull request, then
asserts that all 15 routes were pre-rendered. If a page ever silently fails to build, CI fails.
