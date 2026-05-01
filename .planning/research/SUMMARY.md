# Project Research Summary

**Project:** Roast House
**Domain:** Static brand marketing site (small multi-page, fictional coffee shop, portfolio-grade)
**Researched:** 2026-05-02
**Confidence:** HIGH on Astro 5 + Tailwind v4 core (Tailwind official Astro install path verified live during research). MEDIUM on auxiliary integration versions and beginner-pitfall recovery details.

## Executive summary

Roast House is the rebuild of a single static HTML+CSS prototype into a multi-page, deployed Astro + Tailwind site as a portfolio piece + Astro/Tailwind learning project. The prototype already locks the brand identity (Fraunces + Inter, warm earth-tone palette, hand-drawn cup motif, fictional Manila coffee shop in Poblacion Makati). The rebuild ports the design rather than redesigning.

The recommended approach is Astro 5 with file-based routing, Tailwind v4 via `@tailwindcss/vite` plugin (CSS-first `@theme` config, no `tailwind.config.js`), self-hosted fonts via Fontsource, Astro `<Image>` for all photos sourced locally from Unsplash, content collections for the menu only (everything else as inline markup or `src/data/*.ts`), `@astrojs/sitemap` for SEO, and Netlify free tier for hosting (Vercel is functionally equivalent if preferred).

The biggest risks are predictable: Tailwind v3 vs v4 setup confusion, dynamic class names getting purged in production, hover-only interactions failing on touch, color contrast borderline in the warm palette, CLS from un-dimensioned images, and "works in dev, breaks in prod" surprises caught only by running `npm run build && npm run preview`. Most are prevented by following the official Astro+Tailwind v4 install path and treating preview as the truth.

## Key findings

### Recommended stack (from STACK.md)

| Technology | Version | Purpose |
|-|-|-|
| Astro | `^5.x` | Static site generator, page routing, content collections, image optimization |
| Tailwind CSS | `^4.2.x` | All styling, CSS-first `@theme` config |
| `@tailwindcss/vite` | `^4.2.x` | Tailwind integration for Astro's Vite pipeline (verified current 2026 install path) |
| `@astrojs/sitemap` | `^3.x` | Auto-generates sitemap at build time |
| `@fontsource-variable/fraunces` + `@fontsource-variable/inter` | latest | Self-host fonts, no third-party DNS |
| Sharp | bundled by Astro 5 | Image optimization for `<Image>` |
| `astro-icon` | `^1.x` | Optional inline SVG icons (Lucide etc.) |
| Prettier + `prettier-plugin-astro` + `prettier-plugin-tailwindcss` | latest | Formatting + Tailwind class sorting |
| Netlify free tier | n/a | Hosting (recommended over Vercel for beginner UX, equally good for static output) |

**What NOT to use:** `@astrojs/tailwind` (legacy, Tailwind v3-only), `tailwind.config.js` (Tailwind v4 uses CSS-first `@theme`), React/Vue/Svelte islands (PROJECT.md constraint), animation libs (GSAP/Framer Motion/Lenis), CSS-in-JS, real CMS, Bootstrap/Bulma, live Google Maps iframe, GA4/Meta Pixel.

### Expected features (from FEATURES.md)

**Must have (table stakes):**
- Brand hero with name, tagline, primary CTA
- Hours of operation by day, address with city/neighborhood
- Working "Get directions" link, `tel:` and `mailto:` links
- Menu with names, descriptions, prices, tasting notes
- Brand story copy, footer, site navigation
- Mobile responsive layout
- Per-page `<title>` and `<meta description>`
- Open Graph image and tags
- Sitemap.xml, robots.txt
- Visible focus states, alt text on every image, 404 page
- Favicon

**Should have (differentiators / portfolio polish):**
- Hand-drawn cup motif preserved
- Editorial typography (Fraunces + Inter), self-hosted
- Warm earth-tone palette ported to `@theme` tokens
- Editorial section pattern (`SectionHead` component)
- Photo gallery on Visit or Story (3–6 Unsplash photos with attribution)
- Story timeline with milestones, stats block (already in prototype)
- Fifth page: Beans or Journal — **recommend Journal** (exercises Astro content collections, the framework's signature feature)
- Animated steam on hero cup, wrapped in `prefers-reduced-motion`
- Astro `<Image>` with AVIF/WebP for all photos
- Skip-to-content link
- LocalBusiness JSON-LD
- README that doubles as case study

**Defer (v2+):**
- "Open now" computed indicator
- Per-page OG images
- Print stylesheet for menu, allergen tags, holiday hours
- RSS feed (if Journal chosen)
- Cookieless analytics, dark mode, internationalization

**Anti-features (deliberately not building):** real ordering, reservations, auth, live chat, real newsletter, comments, site search, custom domain, live Google Maps iframe, hero video, parallax, carousel, pop-ups, animation libraries.

### Architecture approach (from ARCHITECTURE.md)

Static multi-page Astro site. Build emits plain HTML, ships zero JavaScript by default. Tailwind compiles a single CSS file scoped to detected utility classes. No server, no database, no client framework runtime. Hosted on Netlify free tier.

**Project structure:**
```
src/
├── pages/         # one file per route: index, menu, story, visit, beans/journal, 404
├── layouts/       # exactly one BaseLayout.astro
├── components/    # ~10 components, flat folder (Header, Footer, Hero, MenuItem, SectionHead, Cup, StatGrid, QuoteBlock, VisitCard, Gallery, SEO)
├── content/       # content collection for menu only (config.ts + menu/*.md)
├── data/          # plain TS modules: nav.ts, hours.ts, site.ts
├── assets/        # images Astro should optimize (menu/, shop/, og/)
└── styles/        # global.css with @import "tailwindcss" + @theme tokens
public/            # favicon, robots.txt, og-default.jpg
```

**Major components:**
1. `BaseLayout.astro` — HTML shell, head, font preload, global CSS, header, slot, footer. Props: title, description, ogImage.
2. `Header.astro` / `Footer.astro` — site chrome, used everywhere.
3. `MenuItem.astro` — one menu card. Used on Menu page and Home featured strip.
4. `Hero.astro`, `Cup.astro`, `SectionHead.astro`, `StatGrid.astro`, `QuoteBlock.astro`, `VisitCard.astro`, `Gallery.astro` — reusable building blocks.

**Content strategy:** content collection for menu items only (4–12 items, repeats the same shape, gets Zod schema validation). Plain TS in `src/data/` for hours, nav, site config. Inline markup in pages for one-off prose. No MDX.

### Critical pitfalls (top from PITFALLS.md)

1. **Tailwind v3 vs v4 setup confusion** (HIGH, setup) — Use `@tailwindcss/vite` plugin and `@import "tailwindcss";` in CSS. No `tailwind.config.js`. Theme tokens via `@theme` block.
2. **Dynamic class names purged in production** (HIGH, page build) — Always write full class strings. Use lookup objects for variants. Run `npm run build && npm run preview` before every push.
3. **Web font FOUT/FOIT tanking LCP** (HIGH, shell) — Self-host with Fontsource. Preload only above-the-fold weights.
4. **Hover-only interactions break on touch** (HIGH, page build) — Pair hover with persistent affordance (underline, border, contrast). Always include `focus-visible:` states.
5. **Color contrast fails WCAG AA in warm palette** (HIGH, polish) — Use `--copper-2 #9c5023` for prices/kickers on light backgrounds. Audit `--text-muted` on `--bg`. Run axe DevTools.
6. **CLS from images without dimensions** (HIGH, page build) — Use Astro `<Image>` everywhere. Always set width/height or aspect-ratio. Remote images need `image.domains` config.
7. **`node_modules` / `.env` in git** (HIGH, setup) — Verify Astro's `.gitignore` is preserved when scaffolding inside the existing prototype repo.
8. **"Works in dev, breaks in prod"** (HIGH, deploy) — Habit: `npm run build && npm run preview` before every push.
9. **Mobile menu missing** (MEDIUM-HIGH, page build) — Build a mobile menu (disclosure pattern with `<details>`, or vanilla JS toggle) before declaring nav done.
10. **Accessibility (lang, semantics, alt)** (MEDIUM-HIGH, polish) — Preserve prototype's semantic markup during port. One `<h1>` per page. axe DevTools on every page.
11. **Force pushing or losing local work** (HIGH, all phases) — Treat `--hard`, `--force`, `-D`, `checkout .` as red-flag commands. Memorize `git reflog`.

## Implications for roadmap

The build order from ARCHITECTURE.md maps to roadmap phases. Each phase ships a working, deployable site at completion.

### Phase 1: Scaffold (Astro + Tailwind v4 baseline)
**Rationale:** Get a working Astro + Tailwind v4 setup with one styled page on `localhost:4321` before doing anything else. This is the riskiest setup step (Pitfalls 1, 7) because the v3-vs-v4 install path is the most common beginner failure mode.
**Delivers:** Astro project scaffolded, Tailwind v4 wired via `@tailwindcss/vite`, single placeholder home page rendering with one verified Tailwind utility, prototype files moved to `archive/` for reference, `.gitignore` confirmed, first commit.
**Avoids:** Pitfall 1 (Tailwind v3 setup), Pitfall 7 (committing node_modules).

### Phase 2: Layout shell + design tokens
**Rationale:** Lock the brand visual system once, in `BaseLayout.astro` and `global.css` `@theme`, before building any real pages. This is the once-and-for-all phase for fonts, palette, type scale, header, footer.
**Delivers:** `BaseLayout.astro` with `<head>`, font preload, global CSS import, `<Header>`, `<slot>`, `<Footer>`. `Header.astro` and `Footer.astro` with real markup and nav links. `global.css` with `@theme` tokens (palette, font stacks, radius). `SectionHead.astro` reusable component. Self-hosted Fraunces + Inter via Fontsource.
**Uses:** Astro layouts, Tailwind v4 `@theme`, Fontsource.
**Avoids:** Pitfall 3 (FOUT/FOIT), Pitfall 12 (layout misuse), Pitfall 14 (semantic HTML preservation).

### Phase 3: Home page port
**Rationale:** First real page, ports prototype 1:1 in look and feel. Exercises all the Tailwind classes the rest of the site will use, surfaces hover/focus/responsive bugs early.
**Delivers:** `index.astro` with hero, strip, featured menu (3 hardcoded cards initially), story teaser, quote, visit teaser. `Hero.astro`, `Cup.astro`, `QuoteBlock.astro`, `StatGrid.astro` components. Visually matches prototype at 320px / 768px / 1024px. Keyboard focus on every interactive element.
**Implements:** Hero, brand motif, social proof from FEATURES.md.
**Avoids:** Pitfall 4 (hover-only), Pitfall 13 (mobile menu — nav must work at 375px before this phase ends).

### Phase 4: Menu page + content collection
**Rationale:** Introduces Astro content collections, the framework's signature feature and a strong portfolio talking point. Builds on Home (the `MenuItem.astro` component) so re-uses earlier work.
**Delivers:** `src/content.config.ts` with menu schema (Zod). 4–8 menu items in `src/content/menu/*.md`. `MenuItem.astro` accepts a collection entry. `menu.astro` page fetches all items, groups by category, renders. Home featured strip refactored to pull from the collection (`featured: true`).
**Uses:** Astro content collections, Zod schemas.
**Avoids:** Pitfall 10 (Zod schema mismatch — define schema first, content second).

### Phase 5: Story, Visit, depth page
**Rationale:** Fills out the remaining 3 pages and adds the photo gallery (the first time `<Image>` gets used at scale). Picks Journal as the depth page (per FEATURES.md recommendation) to exercise Astro content collections again.
**Delivers:** `story.astro` with prose port, `StatGrid`, optional gallery. `visit.astro` with `VisitCard.astro` (address, hours, contact), Google Maps directions link, gallery. `journal.astro` index + `journal/[slug].astro` dynamic route, with 2–4 short markdown posts. Astro `<Image>` for all photos sourced from Unsplash to `src/assets/`.
**Implements:** Story timeline, Visit card, Journal/depth page from FEATURES.md.
**Avoids:** Pitfall 6 (CLS from un-dimensioned images), Pitfall 11 (case-sensitive routing on Netlify).

### Phase 6: SEO, accessibility, performance polish + deploy
**Rationale:** This is the Lighthouse 90+ pass and the live URL milestone. Every cross-cutting concern (SEO, a11y, perf) gets verified end-to-end against the deployed site, not localhost.
**Delivers:** `@astrojs/sitemap` integration. `public/robots.txt`, `public/og-default.jpg` (1200x630), favicon. Per-page `title` + `description` props confirmed on all 5 pages. LocalBusiness JSON-LD on Home or Visit. Skip-to-content link. WCAG AA contrast audit (axe DevTools). `prefers-reduced-motion` on hero steam. Lighthouse 90+ in all four categories on the deployed URL. GitHub repo connected to Netlify, auto-deploy on push to `main` verified.
**Avoids:** Pitfalls 5, 8, 9, 14 (contrast, dev-vs-prod surprises, render-blocking, accessibility).

### Phase 7: README case study + final polish
**Rationale:** The README is part of the deliverable. A portfolio piece without a written case study reads like a class assignment.
**Delivers:** README.md with site description, live URL, tech stack, screenshots (mobile + desktop), Lighthouse scores, what was built, what was learned. Final polish pass (rough edges, missing focus states, mobile spacing, image attributions). Final deploy.
**Implements:** README/case study from FEATURES.md.

## Sources

- `.planning/research/STACK.md` — full stack research (Astro 5 + Tailwind v4, Fontsource, Netlify, deny list)
- `.planning/research/FEATURES.md` — table stakes, differentiators, anti-features, page-by-page map, MVP definition
- `.planning/research/ARCHITECTURE.md` — folder layout, component boundaries, content strategy, build order with deliverables
- `.planning/research/PITFALLS.md` — 15 pitfalls with severity, phase, prevention, recovery
- `.planning/PROJECT.md` — locked decisions, scope, audience, constraints

---
*Research synthesis for Roast House. Synthesized: 2026-05-02.*
