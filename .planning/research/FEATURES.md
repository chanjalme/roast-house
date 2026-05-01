# Features Research

**Domain:** Small independent coffee shop / restaurant brand marketing site (fictional, portfolio piece)
**Researched:** 2026-05-02
**Confidence:** MEDIUM (industry pattern from training data, not a 2026 survey). HIGH on spec-driven items (Schema.org, WCAG, Lighthouse, OG).

## Domain snapshot

A small independent cafe site does five jobs, in this order:
1. Convince a stranger the place is real, open, and worth visiting.
2. Show what's served and what it costs.
3. Tell the brand story so the place feels chosen.
4. Get the visitor to the door.
5. Surface depth (beans, journal, gallery) for visitors who already trust the brand.

For a portfolio version, a sixth job: prove the builder can ship clean, accessible, performant, deployable code.

The shop is fictional, so transactional features (real ordering, reservations, payments, auth) are anti-features by definition. PROJECT.md's Out of Scope already locks these out.

## Table stakes (users expect these)

| Feature | Complexity | Page | Notes |
|---------|------------|------|-------|
| Brand hero with name, tagline, primary CTA | LOW | Home | Already in prototype. |
| Hours of operation by day | LOW | Visit, footer/strip | Already present. |
| Physical address with city/neighborhood | LOW | Visit, footer | Already present. |
| Working "Get directions" link | LOW | Visit, hero secondary CTA | `https://www.google.com/maps/search/?api=1&query=<place>`. Currently `href="#"`. |
| Tap-to-call phone link | LOW | Visit, footer | `tel:+63281234567`. Currently plain text. |
| Tap-to-email link | LOW | Visit, footer | `mailto:hello@roasthouse.ph`. |
| Menu with names, descriptions, prices | LOW | Menu | Prototype has 4 items; real menus run 12 to 25. Group by category. |
| Menu item descriptions (notes, origin, method) | LOW | Menu | Prototype already does this well. |
| Photos of space and food | MEDIUM | Visit/Story gallery, Home | PROJECT.md requires 3–6 Unsplash photos with attribution. Use `<Image />`. |
| Brand story / about copy | LOW | Story | Prototype seeds this. |
| Footer with copyright, social links, repeated address | LOW | All pages | Reuse as Astro layout component. |
| Site navigation in header | LOW | All pages | Real page links: Home, Menu, Story, Visit, Beans/Journal. |
| Mobile responsive layout | LOW | All pages | Tailwind `sm: md: lg:`. |
| Favicon | LOW | All pages | Generate from cup mark or "RH" monogram. |
| Per-page `<title>` and `<meta description>` | LOW | All pages | Astro layout props. |
| Open Graph image and tags | LOW | All pages | One static OG image (1200x630) is enough for v1. |
| Sitemap.xml and robots.txt | LOW | Build output | `@astrojs/sitemap`. |
| Visible focus states | LOW | All pages | Tailwind `focus-visible:ring-*`. |
| Alt text on every image | LOW | All pages | PROJECT.md requirement. |
| 404 page | LOW | `src/pages/404.astro` | Astro convention. |
| HTTPS | LOW | Hosting | Default on Netlify and Vercel. |

## Differentiators (competitive advantage / portfolio polish)

| Feature | Complexity | Page | Notes |
|---------|------------|------|-------|
| Hand-drawn cup motif preserved | LOW | Home hero | Port existing CSS cup or upgrade to SVG. Already a signature. |
| Editorial typography (Fraunces + Inter) | LOW | All pages | Already in prototype. Self-host. |
| Warm earth-tone palette + subtle radial gradients | LOW | All pages | Port to Tailwind theme tokens. |
| Editorial section pattern (kicker + headline + lede) | LOW | Home, Story, Beans/Journal | Standardize as `<SectionHead>` component. |
| Photo gallery on Visit or Story | MEDIUM | Visit or Story | 3–6 photos. No lightbox in v1. |
| Story timeline with milestones | LOW | Story | 4–6 fictional milestones. |
| Beans page or Journal page | MEDIUM | Beans/Journal | See "fifth page" decision below. |
| "Open now" indicator | MEDIUM | Visit, header eyebrow | Computed from current time vs hours table. JS island. UTC+8. |
| Embedded static map (no live JS) | LOW | Visit | Static image or styled placeholder + "Open in Google Maps" link. |
| Stats block ("11 years, 34 farms, 1.2M cups") | LOW | Story | Already in prototype. |
| Animated steam on hero cup | LOW | Home | Wrap in `prefers-reduced-motion: reduce`. |
| `prefers-reduced-motion` handling | LOW | All pages with motion | Tailwind `motion-reduce:` variant. |
| Self-hosted fonts via `@fontsource` | LOW | All pages | Replaces Google Fonts CDN link. |
| Astro `<Image>` with AVIF/WebP/srcset/dimensions | LOW | Pages with photos | Required for Lighthouse 90+. |
| Lazy-load below-fold images | LOW | All pages | `<Image />` does this by default. |
| Skip-to-content link | LOW | All pages | Standard pattern, missing from prototype. |
| README that doubles as case study | LOW | Repo root | "What was built / what was learned / live URL / Lighthouse scores". |
| LocalBusiness JSON-LD | LOW | Home or Visit | Schema.org/CafeOrCoffeeShop. |
| Per-page OG images | MEDIUM | All pages | Build-time via `satori` / `@vercel/og`, or hand-author 5. v1.x. |
| Print stylesheet for menu | LOW | Menu | `@media print`. Optional. |

## Anti-features (deliberately not building)

| Anti-feature | Why excluded |
|--------------|--------------|
| Real online ordering / cart / checkout | Fictional shop; PROJECT.md out of scope. |
| Real reservation / booking system | Same. |
| User accounts / login / auth | No backend; biggest scope-explosion risk. |
| Live chat widget | Third-party JS, hurts Lighthouse Performance. |
| Real newsletter signup | Needs API key, GDPR notice, double-opt-in. PROJECT.md out of scope. |
| Comments on Journal posts | Spam, moderation, backend. |
| Site search | A 5-page site doesn't need it. |
| Internationalization (EN/Tagalog) | PROJECT.md out of scope. |
| Custom CMS / admin panel | Fictional shop has no owner. |
| Live Google Maps iframe | ~300 KB JS, tanks Lighthouse. |
| Cookie consent banner | Site sets no cookies, no banner needed. |
| GA4 / Meta Pixel | Cookies + Lighthouse penalty for no real audience. |
| Real-time "now playing" widget | Needs backend feed. |
| Animation libs (GSAP, Framer Motion, Lenis) | PROJECT.md out of scope. |
| Heavy hero video background | Hurts Performance, battery, accessibility. |
| Parallax scrolling | Janky on mobile, hostile to reduced-motion. |
| Carousel / hero slider | Low engagement, bad accessibility. |
| Pop-up modal on first visit | Hostile UX, bad Lighthouse. |
| Instagram feed embed | Heavy iframe, breaks when account changes. |
| Multi-currency pricing | Tourist reflex; fictional prices in PHP. |
| Online gift card purchase | No payments. |
| Job application form with file upload | Form handling, file upload, backend, spam. |
| Custom domain | PROJECT.md out of scope; default subdomain fine. |

## Cross-cutting concerns

### SEO

| Feature | Confidence |
|---------|------------|
| Per-page `<title>` and `<meta description>` | HIGH |
| Open Graph tags (og:title, description, image, url, type) | HIGH |
| Twitter Card tags (`twitter:card="summary_large_image"`) | HIGH |
| Canonical URL on every page | HIGH |
| Sitemap.xml | HIGH |
| robots.txt | HIGH |
| LocalBusiness / CafeOrCoffeeShop JSON-LD | HIGH |
| BreadcrumbList JSON-LD on Beans/Journal post pages | MEDIUM, optional |
| Article JSON-LD on Journal posts | HIGH if Journal chosen |
| Semantic HTML (one `<h1>` per page) | HIGH |
| Descriptive `<a>` text (no "click here") | HIGH |
| Image filenames + alt text describe content | HIGH |

### Accessibility

| Feature | Notes |
|---------|-------|
| WCAG 2.1 AA color contrast | Prototype's `--text-muted` (#6a5443) on `--bg` (#f5ede1) is borderline; audit. |
| Visible focus states | Tailwind `focus-visible:ring-2 focus-visible:ring-copper`. |
| Skip-to-content link | Standard, missing from prototype. |
| Keyboard navigation on every interactive element | PROJECT.md requirement. |
| Alt text meaningful images, `alt=""` decorative | PROJECT.md requirement. |
| `<html lang="en">` | Prototype has it. |
| Reduced-motion handling for steam, hover transitions | `motion-reduce:` Tailwind variant. |
| Touch targets >=44x44 CSS px on mobile | Audit footer links. |
| Heading order sequential (no h1 → h3 skips) | Audit per page. |
| ARIA only when semantic HTML insufficient | Prototype's `aria-hidden="true"` on cup is correct. |

### Performance

| Feature | Notes |
|---------|-------|
| Static site (no JS by default) | Astro default. Lighthouse 90+ achievable. |
| Self-hosted fonts with `font-display: swap` | `@fontsource-variable/*`. |
| Subset font weights to only what's used | Audit and drop unused. |
| Preload critical fonts | `<link rel="preload">` for body font. |
| Astro `<Image>` for responsive images | Required. |
| Lazy-load below-fold images | `<Image />` default. |
| Inline critical CSS | Astro inlines per-component styles. |
| No render-blocking JS | Static site has none unless added. |
| HTTP caching headers | Free-tier defaults are fine. |
| Bundle budget: zero-JS by default, opt-in islands only when needed | "Open now" is a justified case. |

### Analytics

Recommended: ship v1 with **none**. Add a one-line note in the README: "Analytics deliberately omitted: no audience to analyze, no cookies set, no banner needed." If the builder later wants to demonstrate analytics integration, pick one cookieless option (Cloudflare Web Analytics, Plausible, Vercel/Netlify Analytics). Avoid GA4/Meta Pixel: cookie banner required, Lighthouse Best Practices penalty.

## Page-by-page feature map

### Home (`/`)
- Table stakes: Hero (brand, tagline, primary CTA, secondary CTA); eyebrow with current opening status; value-prop strip (already in prototype); selected menu preview (3–4 items, link to full menu); brand story teaser; press pull-quote; visit teaser; footer.
- Differentiators: hand-drawn cup motif; "Open now" live indicator; per-page OG image; LocalBusiness JSON-LD.
- Anti: hero video, hero carousel, popups, live chat, newsletter modal.

### Menu (`/menu`)
- Table stakes: item categories (Espresso, Pour-over, Filter, Pastry); per-item name/description/price; tasting notes/origin/brew method; visual treatment; "rotating roaster's pick"; allergen/dietary tags on pastries.
- Differentiators: print stylesheet; per-item structured data (`Menu`, `MenuItem`); anchor links per category.
- Anti: "Add to cart", "Order online", real-time stock, customization builder.

### Story (`/story`)
- Table stakes: origin narrative; stats block (already in prototype); founders/space photo.
- Differentiators: timeline with 4–6 milestones; direct-trade values section; photo gallery (3–6 Unsplash w/ attribution); press/awards rail.
- Anti: founder LinkedIn embeds, live Twitter feed, investor contact form.

### Visit (`/visit`)
- Table stakes: full address; hours table by day; "Get directions" wired to Google Maps; tap-to-call; tap-to-email; static map image + "Open in Google Maps".
- Differentiators: "Open now" indicator; holiday hours note; transit/parking notes; photo gallery (alternative to Story); LocalBusiness JSON-LD.
- Anti: live Google Maps iframe with API key, reservation form, live wait-time.

### Fifth page: Beans or Journal (pick one)

**Option A: Beans (`/beans`).** Specialty-coffee differentiator. Static content. 3–5 origin cards (region, altitude, varietal, process, tasting notes, fictional farmer/co-op). Brewing recommendations. Direct-trade values extension. Optional per-bean OG image. Skill demonstrated: content-driven Astro pages, semantic HTML, structured data.

**Option B: Journal (`/journal` and `/journal/[slug]`).** Demonstrates Astro content collections (the framework's signature feature). Stronger portfolio signal for frontend hiring. Index lists 2–4 posts (title, date, excerpt). Per-post page with title, date, body in Markdown, "back to journal" link. Astro content collection with Zod schema. RSS feed via `@astrojs/rss`. Article JSON-LD per post. Reading-time estimate.

**Recommendation: Journal.** Exercises a unique-to-Astro feature, produces an RSS feed, gives the case study a "look how Astro lets me build a typed CMS-less blog" beat. Beans is also valid; demonstrates less framework-specific skill.

Anti (both options): comments, reactions, share-count widgets, related-posts ML.

## Feature dependencies

```
Astro project scaffolded
    --requires--> Tailwind theme tokens (palette, fonts) configured
                    --requires--> Shared layout component (head, header, footer)
                                    --requires--> Page routes (Home, Menu, Story, Visit, Beans/Journal)
                                                    --enables--> Per-page SEO (title, meta, OG, JSON-LD)

Brand assets (favicon, OG image, cup SVG)
    --enhances--> All pages

Astro <Image> + astro:assets configured
    --enables--> Photo gallery
    --enables--> Optimized menu item photos
    --enables--> Lighthouse Performance 90+ on photo-heavy pages

Self-hosted fonts (@fontsource)
    --replaces--> Google Fonts CDN link
    --enables--> Faster first paint

@astrojs/sitemap integration
    --enables--> sitemap.xml at build time
    --pairs-with--> robots.txt

Content collection (if Journal chosen)
    --requires--> Zod schema in src/content.config.ts
    --enables--> Journal index page
                    --enables--> Per-post pages via dynamic route
                                    --enables--> RSS feed via @astrojs/rss

LocalBusiness JSON-LD
    --pairs-with--> Hours table, address, phone (must stay consistent)

"Open now" widget (if built)
    --requires--> Hours data in structured format (single source of truth, e.g. src/data/hours.ts)
                    --enables--> Hours table, JSON-LD, "Open now" indicator (all read same data)
```

Notes:
- Hours data should be a single source of truth so the Visit table, JSON-LD, and "Open now" widget can't drift.
- Brand assets (favicon, OG image, cup SVG) gate the polish pass.
- Image pipeline gates Lighthouse 90+. Decide early: import to `src/assets/` (recommended) or remote URLs (faster to ship, harder to optimize).

## MVP definition

### Launch with (v1)

- [ ] Astro + Tailwind project scaffolded, deployed to Netlify or Vercel free tier on push to `main`.
- [ ] Five pages live: Home, Menu, Story, Visit, plus Beans or Journal (recommend Journal).
- [ ] Shared Astro layout: `<head>`, header with nav, footer.
- [ ] Tailwind theme matches prototype palette + Fraunces/Inter pairing.
- [ ] Hero, strip, menu grid, story, quote, visit sections ported from prototype as Astro components.
- [ ] Working "Get directions" link, working `tel:` and `mailto:` links.
- [ ] Per-page `<title>` and `<meta description>`. Single shared OG image. Twitter Card tags. Canonical URL.
- [ ] LocalBusiness JSON-LD on Home or Visit.
- [ ] Sitemap.xml and robots.txt.
- [ ] Favicon.
- [ ] Photo gallery on Visit or Story (3–6 Unsplash photos w/ attribution).
- [ ] Astro `<Image>` for all photos.
- [ ] Self-hosted fonts via `@fontsource`.
- [ ] Skip-to-content link. Visible focus states. WCAG AA contrast. Reduced-motion handling on the steam animation.
- [ ] Mobile responsive at <=480px, ~768px, >=1024px.
- [ ] 404 page.
- [ ] README that doubles as case study (what built, what learned, live URL, screenshots, Lighthouse scores).
- [ ] Lighthouse 90+ in all four categories on the deployed site.

### Add after v1 (v1.x polish)

- [ ] "Open now" computed indicator (small JS island).
- [ ] Per-page OG images (5 hand-authored or build-time generated).
- [ ] Print stylesheet for menu.
- [ ] BreadcrumbList JSON-LD on Beans/Journal post pages.
- [ ] Allergen/dietary tags on menu items.
- [ ] Holiday hours note on Visit.
- [ ] If Journal: RSS feed via `@astrojs/rss` and Article JSON-LD per post.
- [ ] If Beans: per-bean OG images and Product/Article JSON-LD.

### Future (not v1, not v1.x)

- Cookieless analytics (Cloudflare Web Analytics or similar).
- Real newsletter signup with privacy-respecting provider (Buttondown).
- Dark mode (warm palette is low-contrast; would be a redesign).
- Internationalization (English + Tagalog).
- Image lightbox on gallery.

## Sources

- PROJECT.md (scope, audience, constraints, out-of-scope).
- Existing prototype (`index.html`, `styles.css`).
- Schema.org `LocalBusiness` and `CafeOrCoffeeShop` types (HIGH confidence on the spec).
- WCAG 2.1 AA success criteria (HIGH).
- Lighthouse v11+ category definitions (HIGH).
- Open Graph protocol and Twitter Cards (HIGH).
- Astro docs patterns: `astro:assets`, `@astrojs/sitemap`, `@astrojs/rss`, content collections (HIGH on spec, MEDIUM on "current best practice in 2026").
- Industry pattern for small specialty coffee sites (MEDIUM: training data).

## Gaps to validate later

- Astro version-specific feature names should be re-verified against current Astro docs at the start of the build phase.
- Whether per-page OG image generation via `satori` / `@vercel/og` is worth it vs hand-authored is a v1.x decision.
- Beans vs Journal pick should be confirmed during requirements definition.
- Privacy-respecting analytics options should be re-checked at deploy time for free-tier availability.

---
*Features research for: small independent coffee shop brand site (fictional, portfolio piece)*
*Researched: 2026-05-02*
