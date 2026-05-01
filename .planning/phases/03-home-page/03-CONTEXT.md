# Phase 3: Home Page — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md + research/ + archive/index.prototype.html + archive/styles.prototype.css

<domain>
## Phase Boundary

Phase 3 ports every section of the prototype's single-page home into the Astro home page (`src/pages/index.astro`), built from reusable Astro components. By the end, the home page renders identically to the prototype's home at desktop, tablet, and mobile widths, with full keyboard navigation, focus rings on every interactive element, and the steam animation respecting `prefers-reduced-motion`.

Phase 3 does NOT touch the menu page, story page, visit page, or journal page. It does not implement Astro Content Collections (Phase 4). It does not add SEO meta beyond what BaseLayout already provides (Phase 6).

The featured-menu strip in Phase 3 uses **hardcoded cards** with the same four items from the prototype. Phase 4 refactors this strip to read from a content collection.
</domain>

<decisions>
## Implementation Decisions

### Locked from PROJECT.md / research / prototype
- All home sections from the prototype get ported (hero, strip, menu grid, story, quote, visit)
- Each section becomes a reusable component where appropriate (Hero, Cup, ValueStrip, MenuItem, StatGrid, QuoteBlock, VisitTeaser, StoryTeaser)
- Cup illustration uses scoped CSS in `Cup.astro` (per `.rules/coding.md` exception: pure brand art, no Tailwind equivalent)
- Steam animation wrapped in `@media (prefers-reduced-motion: no-preference)` so reduced-motion users see a still cup
- All CTA / nav links use the visible `focus-visible:ring-2 focus-visible:ring-copper` pattern set in Phase 2

### Featured menu cards (hardcoded for Phase 3)
Four cards, ported exactly from the prototype:
1. House Espresso — ₱120 single shot — "Our flagship blend. Notes of dark chocolate, brown sugar, and ripe cherry. Pulled short or long."
2. Cortado — ₱160 — "Equal parts espresso and steamed milk. Velvety, balanced, and quietly satisfying."
3. Single-Origin Pour-Over — ₱180 — "Rotating beans from Sagada, Benguet, or Mt. Apo. Brewed by hand on a V60. Ask the barista."
4. Almond Croissant — ₱140 — "Twice-baked with frangipane filling. Flaky, buttery, and shamelessly indulgent."

Each card's image placeholder is a CSS gradient (per the prototype's `.dish-1` through `.dish-4`). Phase 4 will replace these gradients with Astro `<Image>` and Unsplash photos.

### Visual fidelity targets (Phase 3 must match)
- Body has the prototype's two radial gradients (copper warmth at top-right, cream at center-left) over `--bg`
- Hero: 1.2fr / 1fr columns at >=880px, single column with cup-on-top at <880px
- Hero h1 uses `clamp(48px, 7vw, 92px)`, with the second word "made with care." italicized in copper
- Strip is 4 columns at >=880px, 2 columns at <880px, with `--paper` background, `--border` border, `--radius` radius, sits 40px above the hero edge (negative margin trick)
- Menu grid: 2 columns at >=880px, 1 column at <880px. Each card is 200px image / flex content at >=880px, 120px image / flex at <880px
- Story is 1.2fr / 1fr columns at >=880px, single column at <880px. Stat block has espresso background, foam text, cream stat numbers
- Quote: serif italic, copper opening mark, centered, max 820px
- Visit card: 1.2fr / 1fr columns at >=880px, single column at <880px

### Out-of-scope for Phase 3 (deferred)
- Real photographs for menu items → Phase 4 (`<Image>` + Unsplash)
- Per-page OG image → Phase 6
- Real menu page (the strip on home is just a teaser)
- Real story page, visit page (the home blocks are teasers)
- "Open now" indicator → v1.x
- Real "Get directions" → wired to `address.mapsUrl` from `src/data/site.ts` (already exists), but the visual placeholder map is Phase 5 Visit page
</decisions>

<canonical_refs>
## Canonical References

### Project context
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`

### Research
- `.planning/research/ARCHITECTURE.md` — Phase C "Home page port" section, component responsibilities (Hero, Cup, MenuItem, StatGrid, QuoteBlock, VisitCard, SectionHead, Gallery)
- `.planning/research/PITFALLS.md` — Pitfalls 4 (hover-only), 5 (warm palette contrast), 13 (mobile menu — already handled), 14 (semantic HTML, alt text); UX pitfalls (44px touch targets, line lengths, prefers-reduced-motion)

### Source of truth for content
- `archive/index.prototype.html` — every section's exact copy and structure
- `archive/styles.prototype.css` — every section's exact spacing, colors, breakpoints, and the cup illustration CSS (lines 170-252)

### Components already built (Phase 2)
- `src/layouts/BaseLayout.astro` (chrome shell)
- `src/components/Header.astro` + `Footer.astro` (already wired)
- `src/components/SectionHead.astro` (use it for the strip's value-prop section, the menu, and any other titled section)

### Data already wired (Phase 2)
- `src/data/site.ts` — name, contact, address (`address.mapsUrl` for "Get directions"), social
- `src/data/nav.ts` — not directly used on home, but kept for consistency
- `src/data/hours.ts` — used by the visit teaser
</canonical_refs>

<specifics>
## Specifics

### Files Phase 3 creates
- `src/components/Hero.astro` — full hero block
- `src/components/Cup.astro` — the CSS coffee cup illustration (scoped style)
- `src/components/ValueStrip.astro` — the 4-item strip below the hero
- `src/components/MenuItem.astro` — one menu card (used hardcoded in Phase 3, content-collection-driven in Phase 4)
- `src/components/StoryTeaser.astro` — the home page's story teaser
- `src/components/StatGrid.astro` — the "11 years / 34 farms / 1.2M cups" block
- `src/components/QuoteBlock.astro` — the press pull-quote
- `src/components/VisitTeaser.astro` — the home page's visit teaser

### Files Phase 3 modifies
- `src/pages/index.astro` — replaces Phase 2 placeholder with the full home composition
- `src/styles/global.css` — adds the body radial gradients (one-time site-wide background flourish)

### Plan split
- **Plan 03-01**: Hero + Cup + ValueStrip (top of the page; new components)
- **Plan 03-02**: MenuItem (hardcoded set of 4) + StoryTeaser + StatGrid + QuoteBlock + VisitTeaser (rest of the page) + responsive/a11y polish + global body gradient
</specifics>

<deferred>
## Deferred

- Photographs for menu items → Phase 4 (replace gradient placeholders with `<Image>`)
- Menu collection (Zod schema, markdown files) → Phase 4
- Story page itself → Phase 5 (the home block is a teaser only)
- Visit page itself → Phase 5 (the home block is a teaser only)
- Story timeline with milestones → Phase 5 (Story page detail)
- Photo gallery → Phase 5
- Per-page OG images → Phase 6
- LocalBusiness JSON-LD → Phase 6
- "Open now" computed indicator → v1.x
</deferred>

---

*Phase: 03-home-page*
*Context gathered: 2026-05-02*
