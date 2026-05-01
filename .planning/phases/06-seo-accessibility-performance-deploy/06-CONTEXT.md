# Phase 6: SEO, Accessibility, Performance, Deploy — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md (SEO/A11Y/PERF/DEPLOY) + ROADMAP.md + research/PITFALLS.md

<domain>
## Phase Boundary

Phase 6 ships the site to a public URL and verifies it scores Lighthouse 90+ in all four categories. It adds the cross-cutting concerns earlier phases deferred: sitemap, robots.txt, brand favicon, OG image, JSON-LD, skip-to-content link, 404 page, font preload, and a Netlify deploy.

By the end, the site is live at a real public URL, every page is crawlable and indexable, every interactive element is keyboard-reachable, and Lighthouse scores >=90 in Performance / Accessibility / Best Practices / SEO on both mobile and desktop emulation.
</domain>

<decisions>
## Implementation Decisions

### What earlier phases already gave us
- BaseLayout sets `<html lang="en">`, title, description, canonical, OG title/description/image, Twitter card (Phase 2) — covers SEO-01..03 partially
- Every interactive element has `focus-visible:ring-2 focus-visible:ring-copper` (Phase 2/3) — covers A11Y-02
- Every image has alt text or aria-hidden (Phases 3/4/5) — covers A11Y-04
- Each page has exactly one `<h1>` (Phases 3/4/5) — covers A11Y-05
- Astro `<Image>` on every content image with explicit width/height + AVIF/WebP (Phases 3/4/5) — covers PERF-01
- `loading="eager"` on hero, `loading="lazy"` on below-fold (Phases 3/4/5) — covers PERF-03
- No third-party scripts (Pitfall 3) — covers PERF-05

### What Phase 6 adds

**SEO (covers SEO-04..08 + tightens 01..03):**
- Install `@astrojs/sitemap`, set `site:` in astro.config.mjs, integration emits `sitemap-index.xml` at build
- Write `public/robots.txt` allowing crawl + pointing at sitemap
- Replace default Astro favicon with brand favicon (`public/favicon.svg` + `.ico` fallback). Use a simple coffee-cup or "RH" mark in copper on cream
- Generate `public/og-default.jpg` (1200x630) — brand wordmark on warm gradient. Use a simple HTML-to-image approach OR hand-craft via a quick design (likely the latter since we have no headless browser)
- Add JSON-LD CafeOrCoffeeShop block on Visit page (full address, geo, hours, telephone, priceRange)
- Verify per-page title/description by adding explicit description props on every page that doesn't already have them

**A11y (covers A11Y-01, A11Y-06, plus 404):**
- Skip-to-content link as the first focusable element in BaseLayout, visually hidden until focused
- 404 page (`src/pages/404.astro`) with same chrome and a "Back to home" link
- Audit touch targets: nav links and buttons should hit 44x44 (most already do; check footer + small links)

**Performance (covers PERF-04, PERF-06):**
- Preload critical fonts (Fraunces 600 + Inter 400 woff2 subsets that are above the fold) via `<link rel="preload">` in BaseLayout head
- `fetchpriority="high"` on the hero image
- `npm run build && npm run preview` verified at the end of each plan + before deploy

**Deploy (covers DEPLOY-01..05):**
- Add `netlify.toml` with build command, publish dir, redirects (404 fallback)
- Initialize a fresh git remote on GitHub (the user runs `gh repo create` or pushes via web flow)
- Connect Netlify via web UI → "Import from GitHub" (one-time, user-driven)
- Verify auto-deploy on push, capture the live URL, run Lighthouse against the deployed URL
- Save Lighthouse scores screenshot for the Phase 7 README

### Out-of-scope for Phase 6
- Custom domain / DNS → user can wire later via Netlify
- Newsletter forms, comments, search → never (PROJECT.md scope)
- Sentry / analytics → v1.x (cookieless option only)
- Image CDN → not needed (Astro static + Netlify CDN is enough)

### Dependencies on user actions
- DEPLOY-01..03 require the user's GitHub + Netlify accounts. I'll prepare every config; the user runs `gh repo create` (or web equivalent) and clicks "Import" on Netlify
- PERF-07 (Lighthouse 90+) needs the deployed URL — verified after deploy
</decisions>

<canonical_refs>
## Canonical References
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`
- `.planning/research/STACK.md` — Confirms `@astrojs/sitemap@^3.x` as the install path; Sharp bundled by Astro
- `.planning/research/PITFALLS.md` — Pitfall 3 (third-party scripts), Pitfall UX-7 (broken links), Pitfall 11 (image attribution)
- Astro docs: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- Schema.org: https://schema.org/CafeOrCoffeeShop
- Netlify Astro docs: https://docs.netlify.com/integrations/frameworks/astro/

## Files already in place (reused/referenced)
- `src/layouts/BaseLayout.astro` (gets the skip-link + font preload + JSON-LD slot + structured props)
- `astro.config.mjs` (gets `site:` + sitemap integration)
- `public/favicon.svg`, `public/favicon.ico` (replaced with brand assets)
</canonical_refs>

<specifics>
## Specifics

### Files Phase 6 creates
- `public/robots.txt`
- `public/og-default.jpg` (or .png — 1200x630, brand wordmark on warm gradient)
- `public/favicon.svg` (replaces Astro default)
- `public/favicon.ico` (replaces Astro default)
- `src/pages/404.astro`
- `netlify.toml`

### Files Phase 6 modifies
- `astro.config.mjs` — adds `site:` + `@astrojs/sitemap` integration
- `src/layouts/BaseLayout.astro` — adds skip-link, font preload links, optional JSON-LD slot
- `package.json` — adds `@astrojs/sitemap` dependency
- `src/pages/visit.astro` — adds CafeOrCoffeeShop JSON-LD
- All page files (home, menu, story, visit, journal index/[slug], 404) — add explicit description on those that don't have one

### Plan split
- **Plan 06-01**: SEO (`@astrojs/sitemap` + robots.txt + brand favicon + og-default + JSON-LD + per-page meta)
- **Plan 06-02**: A11y polish (skip link + 404 page + touch-target audit)
- **Plan 06-03**: Performance (font preload + hero fetchpriority + build/preview verification)
- **Plan 06-04**: Deploy (netlify.toml + git remote + Netlify connect + Lighthouse verification — partly user-driven)
</specifics>

<deferred>
## Deferred
- Custom domain / DNS → user-driven, after first deploy
- Analytics (cookieless) → v1.x
- Sentry / error monitoring → v1.x
- Image CDN → not needed
- Search functionality → never (scope)
</deferred>

---

*Phase: 06-seo-accessibility-performance-deploy*
*Context gathered: 2026-05-02*
