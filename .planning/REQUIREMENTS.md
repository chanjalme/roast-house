# Requirements: Roast House

**Defined:** 2026-05-02
**Core Value:** A live, deployed Roast House site that demonstrates clean, modern, accessible web design and gives the builder hands-on Astro + Tailwind fluency.

## v1 Requirements

Requirements for the deployable portfolio piece. Each maps to a roadmap phase.

### Setup

- [x] **SETUP-01**: Astro 5 project scaffolded inside `~/sites/coffee-shop/` with TypeScript strict mode and dependencies installed
- [x] **SETUP-02**: Existing prototype `index.html` and `styles.css` moved to `archive/` (not deleted) as the visual + content reference
- [x] **SETUP-03**: Tailwind CSS v4 wired via `@tailwindcss/vite` plugin in `astro.config.mjs`, with `@import "tailwindcss";` in `src/styles/global.css`
- [x] **SETUP-04**: A test Tailwind utility (`bg-red-500` or similar) renders correctly on `npm run dev` and persists through `npm run build && npm run preview`
- [x] **SETUP-05**: `.gitignore` includes `node_modules/`, `dist/`, `.astro/`, `.env`, `.DS_Store`, `*.log`, and the first commit excludes `node_modules/`
- [x] **SETUP-06**: Self-hosted fonts installed via `@fontsource-variable/fraunces` and `@fontsource-variable/inter`

### Shell (layout + design tokens)

- [x] **SHELL-01**: Single `src/layouts/BaseLayout.astro` exists with `<html>`, `<head>`, font preload links, global CSS import, `<Header />`, `<slot />`, `<Footer />`. Props: `title`, `description`, optional `ogImage`
- [x] **SHELL-02**: `src/styles/global.css` declares brand `@theme` tokens ported from prototype palette (espresso, coffee, copper, copper-2, cream, foam, paper, bg, bg-warm, text, text-muted) and font stacks (`--font-serif`, `--font-sans`)
- [x] **SHELL-03**: `Header.astro` renders the brand mark, navigation links to all 5 pages, and a "Find us" CTA. Mobile menu pattern (disclosure or vanilla JS toggle) keyboard-accessible at <=480px width
- [x] **SHELL-04**: `Footer.astro` renders brand, copyright, social links, repeated address. Footer links use real placeholder URLs or are removed (no `href="#"`)
- [x] **SHELL-05**: `SectionHead.astro` reusable component (kicker + h2 + lede) used wherever the editorial section pattern repeats
- [x] **SHELL-06**: `src/data/site.ts`, `src/data/nav.ts`, `src/data/hours.ts` exported as the single source of truth for site name/tagline/contact, navigation, and hours

### Home page

- [x] **HOME-01**: `src/pages/index.astro` renders hero (brand, tagline, primary "See the menu" + secondary "Get directions" CTAs, hand-drawn cup motif), value-prop strip, featured menu (3 items), story teaser, press pull-quote, visit teaser
- [x] **HOME-02**: `Hero.astro`, `Cup.astro`, `QuoteBlock.astro`, `StatGrid.astro` components built and used appropriately
- [x] **HOME-03**: Home page visually matches the prototype's design at 320px, 768px, and 1024px viewports (port, not redesign)
- [x] **HOME-04**: Steam animation on the hero cup wrapped in `motion-safe:` so `prefers-reduced-motion: reduce` users do not see it

### Menu page

- [x] **MENU-01**: `src/content.config.ts` defines a `menu` content collection with a Zod schema (name, description, price, currency, category, image, featured, order)
- [x] **MENU-02**: 4–8 menu items added as markdown files in `src/content/menu/` with valid frontmatter that passes the Zod schema at build time
- [x] **MENU-03**: `MenuItem.astro` component accepts a collection entry and renders image, name, description, price with currency
- [x] **MENU-04**: `src/pages/menu.astro` fetches all items via `getCollection('menu')`, groups by category, renders the full menu
- [x] **MENU-05**: Home featured strip refactored to pull from the same collection (`featured: true`), removing hardcoded duplication

### Story page

- [x] **STORY-01**: `src/pages/story.astro` renders origin narrative ported from prototype, stat block (`StatGrid`), and a 4–6 milestone timeline of fictional events
- [x] **STORY-02**: Story page reuses `SectionHead.astro` and the editorial pattern set in shell phase

### Visit page

- [x] **VISIT-01**: `src/pages/visit.astro` renders address, hours table by day, "Get directions" button wired to `https://www.google.com/maps/dir/?api=1&destination=...`, tap-to-call `tel:` link, tap-to-email `mailto:` link
- [x] **VISIT-02**: `VisitCard.astro` reusable component encapsulates address + hours + contact
- [x] **VISIT-03**: Static map image or styled placeholder displayed (no live Google Maps iframe)

### Depth page (Journal recommended; Beans alternative)

- [x] **DEPTH-01**: Fifth page exists at `/journal` (recommended) or `/beans`, linked from header navigation
- [x] **DEPTH-02**: If Journal: index page `journal/index.astro` lists 2–4 markdown posts (title, date, excerpt). Per-post pages render at `journal/[slug].astro` via dynamic route. `journal` content collection with Zod schema. If Beans: 3–5 origin cards (region, altitude, varietal, process, tasting notes, fictional farmer/co-op)

### Photo gallery

- [x] **GALLERY-01**: `Gallery.astro` component renders a 3–6 photo grid using Astro's `<Image>` component, with explicit width/height to prevent CLS
- [x] **GALLERY-02**: 3–6 photos sourced from Unsplash, downloaded into `src/assets/`, attributed in alt text or a captions block (and in the README)
- [x] **GALLERY-03**: Gallery placed on either the Visit page or the Story page (single placement, not duplicated)

### SEO

- [x] **SEO-01**: Every page has a unique `<title>` and `<meta name="description">` set via `BaseLayout` props
- [x] **SEO-02**: Open Graph tags (og:title, og:description, og:image, og:url, og:type) and Twitter Card (`twitter:card="summary_large_image"`) present on every page
- [x] **SEO-03**: Canonical `<link rel="canonical">` URL set on every page using `Astro.site` and `Astro.url.pathname`
- [x] **SEO-04**: `@astrojs/sitemap` integration generates `sitemap-index.xml` at build time, with `site:` set in `astro.config.mjs`
- [x] **SEO-05**: `public/robots.txt` allows crawling and points at the sitemap URL
- [x] **SEO-06**: LocalBusiness or CafeOrCoffeeShop JSON-LD block included on Home or Visit page with name, address, geo, openingHoursSpecification, telephone, priceRange
- [x] **SEO-07**: `public/og-default.jpg` (1200x630) exists and is referenced from `og:image`
- [x] **SEO-08**: `public/favicon.svg` (and `.ico` fallback) replaces the default Astro favicon

### Accessibility

- [x] **A11Y-01**: Skip-to-content link is the first focusable element on every page, hidden until focused
- [x] **A11Y-02**: Visible focus states (`focus-visible:ring-2`) on every interactive element; tab through every page lands on a clear ring or outline
- [x] **A11Y-03**: WCAG 2.1 AA color contrast verified for every text/background combination (axe DevTools clean)
- [x] **A11Y-04**: Every image has `alt`. Decorative images use `alt=""` and `aria-hidden="true"`. CSS cup illustration stays `aria-hidden="true"`
- [x] **A11Y-05**: Each page has exactly one `<h1>` and a sequential heading order (no h1 → h3 skips)
- [x] **A11Y-06**: Touch targets >= 44x44 CSS px on mobile (audit nav links, footer links, buttons)
- [x] **A11Y-07**: `<html lang="en">` set on every page

### Performance

- [x] **PERF-01**: Astro `<Image>` used for every content image, with explicit width/height and AVIF/WebP output
- [x] **PERF-02**: Hero cup illustration kept as scoped CSS in `Cup.astro` (no JS, no library)
- [x] **PERF-03**: Below-the-fold images use `loading="lazy"`. Hero image (if any) uses `loading="eager"` and `fetchpriority="high"`
- [x] **PERF-04**: Critical fonts preloaded with `<link rel="preload" as="font" type="font/woff2" crossorigin>`. Only above-the-fold weights preloaded
- [x] **PERF-05**: No render-blocking third-party scripts. No GA4, no Meta Pixel, no live chat widget
- [x] **PERF-06**: `npm run build && npm run preview` runs cleanly before every deploy push (habit verified by exit gate per phase)
- [x] **PERF-07**: Lighthouse Performance, Accessibility, Best Practices, and SEO all score >= 90 on the deployed URL (mobile and desktop)

### Deploy

- [x] **DEPLOY-01**: Project pushed to a public GitHub repo connected to Netlify free tier (or Vercel if preferred)
- [x] **DEPLOY-02**: Netlify auto-deploys on push to `main` with auto-detected Astro build settings (`npm run build`, publish dir `dist/`)
- [x] **DEPLOY-03**: Site is live at a real public URL (default Netlify subdomain is fine, e.g. `roast-house.netlify.app`)
- [x] **DEPLOY-04**: All five pages reachable at their lowercase URLs (`/`, `/menu`, `/story`, `/visit`, `/journal` or `/beans`) on the deployed site, all internal links resolve
- [x] **DEPLOY-05**: 404 page exists at `src/pages/404.astro` with the same layout and a "back to home" link

### Documentation

- [x] **DOCS-01**: README.md doubles as a case study: site description, live URL, tech stack, screenshots (mobile + desktop), Lighthouse scores, what was built, what was learned, image attribution

## v2 Requirements (deferred to a later milestone)

### Polish features

- **POLISH-01**: "Open now" computed indicator (small JS island, reads from `src/data/hours.ts`, UTC+8)
- **POLISH-02**: Per-page Open Graph images (5 hand-authored or build-time generated via `satori`)
- **POLISH-03**: Print stylesheet for the menu (`@media print`)
- **POLISH-04**: BreadcrumbList JSON-LD on Beans/Journal post pages
- **POLISH-05**: Allergen / dietary tags (V, VG, GF) on menu items
- **POLISH-06**: Holiday hours note on Visit page
- **POLISH-07**: If Journal: RSS feed via `@astrojs/rss` and Article JSON-LD per post
- **POLISH-08**: If Beans: per-bean Open Graph images and Product/Article JSON-LD
- **POLISH-09**: `astro-icon` integration to replace strip emoji glyphs with Lucide SVGs

## Out of Scope

| Feature | Reason |
|---------|--------|
| Real online ordering / cart / checkout | Shop is fictional; PROJECT.md out of scope. Adds backend, auth, payments. |
| Real reservation / booking system | Same. |
| User accounts, login, authentication | No backend; biggest scope-explosion risk. |
| Live chat widget (Intercom, Tawk.to, Drift) | Third-party JS hurts Lighthouse Performance. |
| Real newsletter signup with provider | PROJECT.md out of scope. Skipped or rendered as a non-functional demo. |
| Comments on Journal posts | Spam, moderation, backend. |
| Site search | A 5-page site does not need it. |
| Internationalization (English + Tagalog) | PROJECT.md out of scope. Doubles content work. |
| Custom CMS or admin panel | Fictional shop has no owner. |
| Live Google Maps iframe with API key | ~300 KB of JS, leaks user IP, needs billing on the API key, tanks Lighthouse. |
| Cookie consent banner | Site sets no cookies (no analytics, no third-party JS), so no banner needed. |
| GA4, Meta Pixel | Cookies trigger banner requirement; Lighthouse Best Practices penalty. |
| Animation libraries (GSAP, Framer Motion, AOS, Lenis) | PROJECT.md out of scope. Tailwind utilities + CSS keyframes cover the steam motion. |
| Hero video background | Heavy bytes, hurts Performance and battery, often inaccessible. |
| Parallax scrolling | Janky on mobile, hostile to reduced-motion users. |
| Carousel / hero slider | Universally low engagement, bad accessibility. |
| Pop-up modal on first visit | Hostile UX, bad Lighthouse. |
| Instagram feed embed widget | Heavy iframe, breaks when account changes, leaks user data. |
| Multi-currency pricing | Tourist reflex; fictional prices in PHP only. |
| Online gift card purchase | No payments. |
| Job application form with file upload | Form handling, file upload, backend, spam. |
| Custom domain | PROJECT.md out of scope; default Netlify subdomain is fine. |
| React, Vue, Svelte islands | PROJECT.md constraint: no JS framework beyond Astro components unless required. |
| Dark mode | Warm palette is low-contrast; would be a redesign. |
| `@astrojs/tailwind` (legacy integration) | Targets Tailwind v3. Use `@tailwindcss/vite` instead. |

## Traceability

Updated during roadmap creation. Each requirement maps to exactly one phase.

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | Complete |
| SETUP-02 | Phase 1 | Complete |
| SETUP-03 | Phase 1 | Complete |
| SETUP-04 | Phase 1 | Complete |
| SETUP-05 | Phase 1 | Complete |
| SETUP-06 | Phase 1 | Complete |
| SHELL-01 | Phase 2 | Complete |
| SHELL-02 | Phase 2 | Complete |
| SHELL-03 | Phase 2 | Complete |
| SHELL-04 | Phase 2 | Complete |
| SHELL-05 | Phase 2 | Complete |
| SHELL-06 | Phase 2 | Complete |
| HOME-01 | Phase 3 | Complete |
| HOME-02 | Phase 3 | Complete |
| HOME-03 | Phase 3 | Complete |
| HOME-04 | Phase 3 | Complete |
| MENU-01 | Phase 4 | Complete |
| MENU-02 | Phase 4 | Complete |
| MENU-03 | Phase 4 | Complete |
| MENU-04 | Phase 4 | Complete |
| MENU-05 | Phase 4 | Complete |
| STORY-01 | Phase 5 | Complete |
| STORY-02 | Phase 5 | Complete |
| VISIT-01 | Phase 5 | Complete |
| VISIT-02 | Phase 5 | Complete |
| VISIT-03 | Phase 5 | Complete |
| DEPTH-01 | Phase 5 | Complete |
| DEPTH-02 | Phase 5 | Complete |
| GALLERY-01 | Phase 5 | Complete |
| GALLERY-02 | Phase 5 | Complete |
| GALLERY-03 | Phase 5 | Complete |
| SEO-01 | Phase 6 | Complete |
| SEO-02 | Phase 6 | Complete |
| SEO-03 | Phase 6 | Complete |
| SEO-04 | Phase 6 | Complete |
| SEO-05 | Phase 6 | Complete |
| SEO-06 | Phase 6 | Complete |
| SEO-07 | Phase 6 | Complete |
| SEO-08 | Phase 6 | Complete |
| A11Y-01 | Phase 6 | Complete |
| A11Y-02 | Phase 6 | Complete |
| A11Y-03 | Phase 6 | Complete |
| A11Y-04 | Phase 6 | Complete |
| A11Y-05 | Phase 6 | Complete |
| A11Y-06 | Phase 6 | Complete |
| A11Y-07 | Phase 6 | Complete |
| PERF-01 | Phase 6 | Complete |
| PERF-02 | Phase 6 | Complete |
| PERF-03 | Phase 6 | Complete |
| PERF-04 | Phase 6 | Complete |
| PERF-05 | Phase 6 | Complete |
| PERF-06 | Phase 6 | Complete |
| PERF-07 | Phase 6 | Complete |
| DEPLOY-01 | Phase 6 | Complete |
| DEPLOY-02 | Phase 6 | Complete |
| DEPLOY-03 | Phase 6 | Complete |
| DEPLOY-04 | Phase 6 | Complete |
| DEPLOY-05 | Phase 6 | Complete |
| DOCS-01 | Phase 7 | Complete |

**Coverage:**
- v1 requirements: 57 total
- Mapped to phases: 57
- Unmapped: 0

---
*Requirements defined: 2026-05-02*
*Last updated: 2026-05-02 after initial definition*
