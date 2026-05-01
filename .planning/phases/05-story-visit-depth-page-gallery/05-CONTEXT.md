# Phase 5: Story, Visit, Depth + Gallery — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md (STORY/VISIT/DEPTH/GALLERY) + ROADMAP.md + research/

<domain>
## Phase Boundary

Phase 5 brings the site from "home + menu" to a full five-page editorial site. It builds three real pages, each linked from the header navigation: Story (origin narrative + milestone timeline + photo gallery), Visit (address, full hours table by day, "Get directions", tap-to-call/email, static map placeholder), and Journal (a second content collection with 3 markdown posts and a dynamic per-post route).

Phase 5 does NOT touch SEO meta beyond what BaseLayout provides (Phase 6). It does not deploy. The Journal collection's posts are short-form fictional content authored inline.
</domain>

<decisions>
## Implementation Decisions

### Locked from PROJECT.md / requirements
- Depth page: **Journal** (per PROJECT.md key decision: "exercises Astro content collections" via dynamic routes)
- Gallery placed on the **Story page** (visual storytelling pairs with narrative). Visit page stays utilitarian
- All three pages reuse Phase 2/3/4 components: BaseLayout, SectionHead, MenuItem (n/a here), QuoteBlock (story), motion classes from Phase 3 polish
- Story milestones live in `src/data/story.ts` (typed array, single source of truth, easy to edit)
- Static map: hand-styled SVG/CSS placeholder with the address pinpoint, not a Google Maps iframe (PROJECT.md "What NOT to use" + Pitfall 3 perf)
- Journal posts use the same Astro 5 `glob()` loader pattern as `menu` (consistency)

### Story page composition
1. Hero block: kicker "Our story", h1 "Eleven years of getting it right." (matches the home teaser title), lede
2. Origin narrative: 3 paragraphs of brand history, expanding the home teaser
3. StatGrid: same 3 stats from home (11 years / 34 farms / 1.2M cups)
4. **Timeline component** (new): 4 milestones rendered vertically on mobile, alternating left/right on desktop
5. **Gallery** (new): 4 photos in a 2x2 grid (desktop) / 1 col (mobile), Astro `<Image>`
6. Press quote (reuse QuoteBlock from home, different quote)

### Visit page composition
1. Hero block: kicker "Visit us", h1 "Come say hi.", lede
2. **VisitCard component** (new): refactored from VisitTeaser inline content, accepts no props (reads from src/data/site.ts and src/data/hours.ts)
3. **StaticMap component** (new): styled SVG/CSS rectangle with a pin marker, "Open in Google Maps" CTA below (same href as Get directions)
4. "Getting here" section: short copy on parking, transit, accessibility (3 bullet items)
5. Refactor: home `VisitTeaser` becomes a thin wrapper around `VisitCard` (no duplication)

### Journal composition
- 3 posts in `src/content/journal/{slug}.md`. Real long-form fictional content (200-400 words each)
- Suggested posts:
  1. "How we cup beans" (an explainer of the cupping protocol)
  2. "What's brewing in Sagada" (a recent visit to a partner farm)
  3. "The case for slow coffee" (a brand essay on craft over speed)
- Frontmatter schema: title, date (Date), excerpt, author, tags
- `/journal` index lists 3 cards with title, date, excerpt
- `/journal/[slug]` renders the full post (markdown body, h1, metadata header)

### Gallery
4 Unsplash photos covering: roastery interior, beans close-up, latte art (different from hero), and a barista at work
Stored in `src/assets/gallery/`. JPEG, 1200px wide, q=80. Sharp emits webp at build.

### Header nav already wired (Phase 2)
`src/data/nav.ts` already exports links for `/story`, `/visit`, `/journal`. Once these pages exist, the nav links go live.

### Out-of-scope for Phase 5
- Per-page OG images, JSON-LD, sitemap → Phase 6
- 404 page → Phase 6
- Live Google Maps iframe → never (PROJECT.md scope)
- Real RSS feed for Journal → v1.x
- Tag pages, archive pages → v1.x
- Image lightbox / lazy modal → v1.x
</decisions>

<canonical_refs>
## Canonical References

### Project context
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` (STORY-01..02, VISIT-01..03, DEPTH-01..02, GALLERY-01..03), `.planning/ROADMAP.md`

### Research
- `.planning/research/PITFALLS.md` — Pitfall 3 (third-party scripts), Pitfall 11 (image attribution), Pitfall 14 (alt text), UX pitfalls (touch targets, line lengths)

### Components reused
- `src/layouts/BaseLayout.astro`
- `src/components/SectionHead.astro` (with the `as` prop from Phase 4)
- `src/components/StatGrid.astro`
- `src/components/QuoteBlock.astro`
- `src/components/VisitTeaser.astro` (refactored in 05-02 to use the new VisitCard)

### Data already wired
- `src/data/site.ts` (address, contact, mapsUrl)
- `src/data/hours.ts`
- `src/data/nav.ts` (links to /story, /visit, /journal already declared)

### New data
- `src/data/story.ts` (timeline milestones)
</canonical_refs>

<specifics>
## Specifics

### Files Phase 5 creates
- `src/data/story.ts`
- `src/components/Timeline.astro`
- `src/components/Gallery.astro`
- `src/components/VisitCard.astro`
- `src/components/StaticMap.astro`
- `src/pages/story.astro`
- `src/pages/visit.astro`
- `src/pages/journal/index.astro`
- `src/pages/journal/[slug].astro`
- `src/content/journal/{3 posts}.md`
- `src/assets/gallery/{4 images}.jpg`

### Files Phase 5 modifies
- `src/content.config.ts` — adds the journal collection
- `src/components/VisitTeaser.astro` — refactor to wrap VisitCard

### Plan split
- **Plan 05-01**: Story page + Timeline + Gallery + 4 gallery photos
- **Plan 05-02**: Visit page + VisitCard + StaticMap + VisitTeaser refactor
- **Plan 05-03**: Journal collection schema + 3 posts + index page + dynamic [slug] route
</specifics>

<deferred>
## Deferred

- Per-page OG images, JSON-LD → Phase 6
- 404 page → Phase 6
- Live Google Maps iframe → never (PROJECT.md scope)
- RSS feed for Journal → v1.x
- Tag/category pages for Journal → v1.x
- Lightbox / modal gallery → v1.x
- Pagination on Journal index (with 3 posts, not needed) → v1.x if posts grow
</deferred>

---

*Phase: 05-story-visit-depth-page-gallery*
*Context gathered: 2026-05-02*
