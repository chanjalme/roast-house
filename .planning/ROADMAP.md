# Roadmap: Roast House

## Overview

Roast House evolves from a single static HTML+CSS prototype into a multi-page, deployed Astro + Tailwind site over seven phases. The journey is structured so every phase ships something demonstrable: Phase 1 produces a working dev server with one styled page; Phase 6 produces the live URL with Lighthouse 90+. Each phase is small enough for a beginner to complete in one or two sittings, and every phase is independently testable in the browser.

## Phases

- [x] **Phase 1: Scaffold** — Astro 5 + Tailwind v4 baseline with one styled placeholder page (completed 2026-05-01)
- [x] **Phase 2: Shell** — BaseLayout, header, footer, design tokens, self-hosted fonts (completed 2026-05-01)
- [x] **Phase 3: Home Page** — Port the prototype's home page sections into Astro components (completed 2026-05-01)
- [x] **Phase 4: Menu + Content Collection** — Astro content collection for menu items, full menu page, refactor home featured strip (completed 2026-05-01)
- [x] **Phase 5: Story, Visit, Depth + Gallery** — Story page, Visit page, Journal/Beans page, photo gallery (completed 2026-05-01)
- [x] **Phase 6: SEO, A11y, Performance, Deploy** — Per-page meta, JSON-LD, sitemap, accessibility pass, Lighthouse 90+, live URL on Netlify (completed 2026-05-01)
- [x] **Phase 7: Case Study README** — README that doubles as a portfolio case study (completed 2026-05-01)

## Phase Details

### Phase 1: Scaffold

**Goal:** Working Astro 5 project with Tailwind v4 wired correctly, one placeholder page rendering on `localhost:4321` with a verified Tailwind utility, prototype archived, `.gitignore` clean, first commit.

**Depends on:** Nothing (first phase)

**Requirements:** SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05, SETUP-06

**Success Criteria** (what must be TRUE):
1. `npm run dev` starts the Astro dev server on `localhost:4321` and renders the placeholder home page
2. A test Tailwind utility (`bg-red-500` or similar) renders correctly in dev AND persists through `npm run build && npm run preview`
3. Prototype `index.html` and `styles.css` are moved to `archive/` (git-tracked, not deleted)
4. `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.env`; first Astro-scaffolded commit does not contain `node_modules/`
5. Fontsource font packages installed (importing them works without errors)

**Plans:** 0/2 plans complete

Plans:
- [ ] 01-01: Scaffold Astro + archive prototype + commit clean
- [ ] 01-02: Wire Tailwind v4 + Fontsource + verify build/preview

---

### Phase 2: Shell (Layout + Design Tokens)

**Goal:** A single `BaseLayout.astro` with global CSS, font preload, header, footer, and SEO defaults. Brand `@theme` tokens declared once. Header includes a working mobile menu. Site-wide data exported from `src/data/`.

**Depends on:** Phase 1

**Requirements:** SHELL-01, SHELL-02, SHELL-03, SHELL-04, SHELL-05, SHELL-06

**Success Criteria** (what must be TRUE):
1. Every page automatically gets header, footer, global styling via `BaseLayout.astro` (verified by adding a stub second page like `/menu` and seeing chrome appear)
2. Brand `@theme` tokens (palette, font stacks, radius) work as Tailwind utilities (`bg-bg`, `text-text`, `font-serif`, `text-copper`)
3. Mobile menu opens and closes via keyboard (Enter/Space/Escape) and touch at 375px viewport width; no nav links are unreachable on mobile
4. Footer links use real placeholder URLs or are removed entirely (zero `href="#"`)
5. `src/data/site.ts`, `src/data/nav.ts`, `src/data/hours.ts` are imported and rendered on the page (single source of truth verified)

**Plans:** 0/2 plans complete

Plans:
- [ ] 02-01: BaseLayout + global CSS + theme tokens + font wiring
- [ ] 02-02: Header (with mobile menu) + Footer + SectionHead + data modules

---

### Phase 3: Home Page

**Goal:** The prototype's home page rebuilt in Astro components with Tailwind, visually matching the prototype at three breakpoints, fully keyboard-navigable, hero steam respecting `prefers-reduced-motion`.

**Depends on:** Phase 2

**Requirements:** HOME-01, HOME-02, HOME-03, HOME-04

**Success Criteria** (what must be TRUE):
1. `index.astro` renders hero, value-prop strip, featured menu (3 hardcoded cards initially), story teaser, press pull-quote, visit teaser
2. Side-by-side compare with the prototype at 320px / 768px / 1024px shows no significant visual regression (intentional design improvements OK)
3. Tab through the home page lands on a visible focus ring on every interactive element
4. With `prefers-reduced-motion: reduce` enabled in DevTools, the steam animation does not play
5. `npm run build && npm run preview` produces a working production build (no purged classes)

**Plans:** 0/2 plans complete

Plans:
- [ ] 03-01: Hero + Cup + value-prop strip
- [ ] 03-02: Featured menu (hardcoded) + story teaser + quote + visit teaser + responsive/a11y pass

---

### Phase 4: Menu + Content Collection

**Goal:** Astro content collection for menu items with Zod schema, 4–8 menu items as markdown, full menu page grouping items by category, home featured strip refactored to read from the same collection.

**Depends on:** Phase 3

**Requirements:** MENU-01, MENU-02, MENU-03, MENU-04, MENU-05

**Success Criteria** (what must be TRUE):
1. `src/content.config.ts` defines a `menu` collection with a Zod schema; deliberately breaking a frontmatter field surfaces a Zod error at build time
2. The menu page at `/menu` renders all items, grouped by category, sorted by `order`
3. The home featured strip reads from `getCollection('menu', ({ data }) => data.featured)`, no hardcoded duplication remains
4. Adding a new markdown file to `src/content/menu/` automatically appears on the menu page (and on the home strip if `featured: true`)
5. `MenuItem.astro` is a single component used on both the home strip and the menu page

**Plans:** 0/2 plans complete

Plans:
- [ ] 04-01: Menu collection schema + content + MenuItem component
- [ ] 04-02: Menu page + home featured strip refactor

---

### Phase 5: Story, Visit, Depth Page + Gallery

**Goal:** All five pages live and linked. Story has narrative + stats + timeline; Visit has working address + hours + directions + tap-to-call/email; depth page (Journal recommended) demonstrates a second content collection or static depth. Photo gallery renders 3–6 Unsplash photos with attribution and no CLS.

**Depends on:** Phase 4

**Requirements:** STORY-01, STORY-02, VISIT-01, VISIT-02, VISIT-03, DEPTH-01, DEPTH-02, GALLERY-01, GALLERY-02, GALLERY-03

**Success Criteria** (what must be TRUE):
1. `/story`, `/visit`, and `/journal` (or `/beans`) all render and are linked from the header navigation
2. "Get directions" on the Visit page opens Google Maps directions to the fictional Poblacion address; `tel:` and `mailto:` links work on a phone (or in DevTools touch emulation)
3. The photo gallery renders 3–6 Unsplash photos using Astro `<Image>`, with explicit width/height producing zero CLS in Lighthouse
4. Image attribution is present in alt text or a captions block (and noted in the README backlog for Phase 7)
5. If Journal: index page lists 2–4 markdown posts; per-post pages render at `/journal/<slug>` via dynamic route. If Beans: 3–5 origin cards render

**Plans:** 0/3 plans complete

Plans:
- [ ] 05-01: Story page + StatGrid + timeline
- [ ] 05-02: Visit page + VisitCard + map link + gallery
- [ ] 05-03: Journal (or Beans) depth page + dynamic route (if Journal)

---

### Phase 6: SEO, Accessibility, Performance, Deploy

**Goal:** Every cross-cutting concern verified end-to-end against the deployed URL. Per-page meta and JSON-LD, sitemap, robots.txt, favicon, OG image, skip-to-content link, contrast audit clean, Lighthouse 90+ in all four categories on mobile and desktop, site live on Netlify (or Vercel) auto-deploying on push to `main`.

**Depends on:** Phase 5

**Requirements:** SEO-01, SEO-02, SEO-03, SEO-04, SEO-05, SEO-06, SEO-07, SEO-08, A11Y-01, A11Y-02, A11Y-03, A11Y-04, A11Y-05, A11Y-06, A11Y-07, PERF-01, PERF-02, PERF-03, PERF-04, PERF-05, PERF-06, PERF-07, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-04, DEPLOY-05

**Success Criteria** (what must be TRUE):
1. Site is live at a real public URL (e.g. `roast-house.netlify.app`); pushing a commit to `main` triggers an auto-deploy that completes successfully
2. Every page has a unique `<title>`, `<meta description>`, `<link rel="canonical">`, and Open Graph tags; verified by viewing source on the deployed URL and using https://www.opengraph.xyz/
3. Sitemap is generated at `<site>/sitemap-index.xml`; robots.txt allows crawling and references the sitemap
4. axe DevTools reports zero accessibility violations on every page; tab through every page reaches every interactive element with a visible focus ring; skip-to-content link is the first focusable element
5. Lighthouse on the deployed URL scores >= 90 in Performance, Accessibility, Best Practices, and SEO on both mobile and desktop emulation
6. 404 page exists at `/404` with the same layout and a "back to home" link; entering a bad URL on the deployed site renders this page

**Plans:** 0/4 plans complete

Plans:
- [ ] 06-01: SEO meta + sitemap + robots.txt + favicon + OG image + JSON-LD
- [ ] 06-02: Accessibility pass (skip link, focus states, contrast audit, semantic HTML check)
- [ ] 06-03: Performance pass (Image optimization, font preload, no render-blocking, build/preview cleanup)
- [ ] 06-04: GitHub + Netlify integration + 404 page + first deploy + Lighthouse verification

---

### Phase 7: Case Study README

**Goal:** A README that doubles as a portfolio case study: site description, live URL, tech stack, mobile + desktop screenshots, Lighthouse scores, "what was built" and "what was learned" sections, image attribution.

**Depends on:** Phase 6

**Requirements:** DOCS-01

**Success Criteria** (what must be TRUE):
1. README.md links to the live URL and includes mobile + desktop screenshots
2. Lighthouse scores (all four categories, mobile and desktop) are documented in the README with screenshots or a results table
3. The README narrates what was built and what was learned in the builder's voice — readable as a case study
4. Unsplash photo attributions are listed in a credits section
5. Final commit pushed; final auto-deploy succeeds; site reflects all README-referenced content

**Plans:** 0/1 plans complete

Plans:
- [ ] 07-01: README case study + screenshots + final polish + final deploy

---

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Scaffold | 0/2 | Complete    | 2026-05-01 |
| 2. Shell | 0/2 | Complete    | 2026-05-01 |
| 3. Home Page | 0/2 | Complete    | 2026-05-01 |
| 4. Menu + Content Collection | 0/2 | Complete    | 2026-05-01 |
| 5. Story, Visit, Depth + Gallery | 0/3 | Complete    | 2026-05-01 |
| 6. SEO, A11y, Performance, Deploy | 0/4 | Complete    | 2026-05-01 |
| 7. Case Study README | 0/1 | Complete    | 2026-05-01 |

**Coverage check:**
- v1 requirements: 57 total
- Mapped to phases: 57
- Unmapped: 0

---
*Roadmap created: 2026-05-02*
