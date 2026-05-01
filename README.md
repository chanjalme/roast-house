# Roast House

A multi-page Astro + Tailwind rebuild of a fictional Manila coffee shop. Built as a portfolio piece and an Astro / Tailwind learning project.

[**Live site**](https://roast-house.netlify.app) · [**GitHub**](https://github.com/chanjalme/roast-house)

---

## Screenshots

| Desktop (1440×900) | Mobile (375×812) |
| --- | --- |
| ![Home page on desktop](docs/screenshots/home-desktop.png) | ![Home page on mobile](docs/screenshots/home-mobile.png) |

## Lighthouse

Audited on the live URL with `lighthouse@latest` (Chrome headless). Both reports are committed under [`docs/lighthouse/`](docs/lighthouse/).

|  | Performance | Accessibility | Best Practices | SEO |
| --- | :-: | :-: | :-: | :-: |
| **Mobile** | 90 | 100 | 100 | 100 |
| **Desktop** | 99 | 100 | 100 | 100 |

PROJECT brief asked for ≥90 in every category on both devices. ✓.

## The brief

Roast House is a fictional neighborhood roastery and café in Poblacion, Makati. The original prototype was a single static HTML page. The brief: rebuild it as a real five-page site that I could put in front of a hiring manager or freelance client and not be embarrassed by.

The site itself is fictional. The build, the stack choices, the Lighthouse score, and the deploy are real.

## Stack

| Layer | Tool |
| --- | --- |
| Framework | [Astro 5](https://astro.build) (file-based routing, content collections, image optimization) |
| Styles | [Tailwind CSS 4](https://tailwindcss.com) with CSS-first `@theme` config |
| Fonts | [Fontsource](https://fontsource.org) — self-hosted Fraunces + Inter variable |
| Images | Astro `<Image>` + Sharp (build-time AVIF / WebP) |
| Hosting | [Netlify](https://www.netlify.com) free tier, auto-deploy on push to `main` |

No JS framework islands. No CMS. No analytics. No third-party scripts on the rendered page.

## What was built

Seven phases, shipped one at a time, each ending with a green production build and an atomic commit.

1. **Scaffold** — Astro 5 + Tailwind v4 baseline, prototype archived, `.gitignore` clean.
2. **Shell** — `BaseLayout`, brand `@theme` palette, self-hosted fonts, sticky header with a mobile disclosure menu, footer, `SectionHead`, typed data modules in `src/data/`.
3. **Home page** — Hero (with motion graphics), 4-item value strip (marquee on hover-pause), featured menu, story teaser with stat block, press pull-quote, visit teaser. Real Unsplash photography swapped in for the original CSS cup illustration. Scroll-reveal animations on every section, gated by `prefers-reduced-motion`.
4. **Menu + content collection** — Astro 5 `glob()` loader, Zod schema (name, description, price, category, image, featured, order), 6 menu items in markdown, `/menu` page grouping by category, home strip refactored to read from the same collection.
5. **Story / Visit / Journal / Gallery** — `/story` with origin narrative, milestone timeline, 4-photo gallery; `/visit` with static CSS map placeholder, address card, "Getting here" cards; `/journal` as a second content collection with a dynamic per-post route and 3 essays.
6. **SEO / A11y / Perf / Deploy** — `@astrojs/sitemap`, `robots.txt`, brand SVG favicon, 1200×630 OG image, CafeOrCoffeeShop JSON-LD on `/visit`, skip-to-content link, 404 page, font preload, hero `fetchpriority="high"`, Netlify deploy with cache headers, Lighthouse audit.
7. **Case study README** — this file.

## What was learned

- **Tailwind v4 with `@theme` is a real upgrade over v3 + JS config.** The brand palette, font stacks, and radius tokens live in one CSS block. No `tailwind.config.js`, no PostCSS config, no separate Tailwind plugin step.
- **Astro 5 content collections + the `image()` schema helper are quietly the best part of the framework.** Frontmatter image paths are validated at build time; Sharp emits AVIF / WebP variants for free. Breaking a frontmatter field surfaces a real Zod error pointing at the file and the field.
- **`prefers-reduced-motion` is a feature, not a constraint.** Wrapping `@keyframes` and the `animation` property inside `@media (prefers-reduced-motion: no-preference)` means the reduced-motion path is "do nothing", not "do something different". Less code, no special branches, and the page is still accessible.
- **Self-hosted fonts via Fontsource beat the Google Fonts CDN for Lighthouse.** No third-party DNS hit, and preloading the latin variable woff2 with `crossorigin="anonymous"` is a one-line change that made LCP measurably faster.
- **The hardest part was knowing when to stop.** Scope creep on a portfolio project is real. Sticking to the seven-phase plan and deferring "nice to have" items kept this finishable in a handful of focused sessions.

## Local development

```bash
git clone https://github.com/chanjalme/roast-house.git
cd roast-house
npm install
npm run dev          # localhost:4321
npm run build        # builds to dist/
npm run preview      # preview the production build
```

## Project structure

```
src/
├── assets/           # gallery + hero + story + menu Unsplash photos
├── components/       # Hero, MenuItem, Timeline, Gallery, VisitCard, ...
├── content/
│   ├── menu/         # 6 menu items (Zod-validated frontmatter)
│   └── journal/      # 3 essays (Zod-validated frontmatter)
├── data/             # site, nav, hours, story milestones (typed const)
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── menu.astro
│   ├── story.astro
│   ├── visit.astro
│   ├── 404.astro
│   └── journal/
│       ├── index.astro
│       └── [slug].astro
└── styles/
    └── global.css   # @theme tokens + base layer + motion CSS
```

## Credits

- Photographs from [Unsplash](https://unsplash.com), used under the Unsplash License. Per-photo credits at [`/menu`](https://roast-house.netlify.app/menu/) and [`/story`](https://roast-house.netlify.app/story/).
- Built by **Christian Jalme** ([GitHub](https://github.com/chanjalme)).
