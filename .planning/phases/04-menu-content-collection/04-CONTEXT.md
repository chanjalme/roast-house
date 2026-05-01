# Phase 4: Menu + Content Collection — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md (MENU-01..05) + ROADMAP.md + research/STACK.md + archive/index.prototype.html

<domain>
## Phase Boundary

Phase 4 introduces an Astro content collection for menu items, builds the dedicated `/menu` page, and refactors the home page's featured menu strip to read from the same collection (eliminating the hardcoded duplication left in Phase 3). By the end of Phase 4, adding a markdown file to `src/content/menu/` automatically appears on `/menu` (and on the home strip if `featured: true`), with the Zod schema catching frontmatter mistakes at build time.

Phase 4 does NOT touch the story page, visit page, or journal/depth page (Phase 5). It does NOT add per-page SEO meta beyond what BaseLayout provides (Phase 6). It does NOT add a CMS or any runtime data fetching, content stays as flat markdown files in the repo.
</domain>

<decisions>
## Implementation Decisions

### Locked from PROJECT.md / research / requirements
- Use Astro 5's content collections with the `glob()` loader (the v5 idiomatic API)
- Zod schema enforces required frontmatter at build time (MENU-01)
- 6 menu items in markdown (within the 4-8 range from MENU-02), ported from prototype + 2 new
- `MenuItem.astro` accepts a typed collection entry and renders Astro `<Image>` (replaces Phase 3's `imageStyle` gradient prop)
- Categories: `brew` and `pastry` (two categories matches the prototype's implied split, beginner-friendly)
- Price stored as a number; currency stored as a string (₱). MenuItem composes them at render time
- `featured: true` flag drives the home strip; `order: number` drives sort within category
- Images: 6 small Unsplash photos downloaded into `src/assets/menu/` so Astro `<Image>` can optimize them at build time. Self-hosted (no third-party DNS hit), versioned in git (small JPEG files)
- Photo attribution: collected in a `## Image credits` section at the bottom of `src/pages/menu.astro` (Pitfall 11) and copied into Phase 7's README

### Menu items (6 total)

**Brews** (4 items):
1. House Espresso, ₱120, featured, order 1, "Our flagship blend. Notes of dark chocolate, brown sugar, and ripe cherry. Pulled short or long."
2. Cortado, ₱160, featured, order 2, "Equal parts espresso and steamed milk. Velvety, balanced, and quietly satisfying."
3. Single-Origin Pour-Over, ₱180, featured, order 3, "Rotating beans from Sagada, Benguet, or Mt. Apo. Brewed by hand on a V60. Ask the barista."
4. Flat White, ₱170, not featured, order 4, "Double ristretto under microfoam milk. Smooth, strong, and impossible to mess up."

**Pastries** (2 items):
1. Almond Croissant, ₱140, featured, order 1, "Twice-baked with frangipane filling. Flaky, buttery, and shamelessly indulgent."
2. Banana Bread, ₱110, not featured, order 2, "Baked daily with overripe Davao bananas, walnuts, and a hint of cinnamon. Pairs with a long black."

This gives 4 featured items (matches Phase 3's home strip count exactly, so the home page renders unchanged after refactor) plus 2 non-featured items that only show on `/menu`.

### Image plan
Six Unsplash photos, fetched via `curl` from `images.unsplash.com` with explicit photo IDs and `&w=800&q=75&fm=jpg` parameters for predictable file sizes. Saved as JPEG to `src/assets/menu/{slug}.jpg`. File sizes target 60-120KB each. Total ~500KB committed to git (acceptable for a portfolio site).

Photo IDs (verified Unsplash photos in the coffee/pastry vertical with permissive licenses):
- espresso: `photo-1510707577719-ae7c14805e3a` (espresso shot)
- cortado: `photo-1485808191679-5f86510681a2` (cortado glass)
- pour-over: `photo-1495474472287-4d71bcdd2085` (V60 pour-over)
- flat-white: `photo-1517701604599-bb29b565090c` (latte art)
- croissant: `photo-1555507036-ab1f4038808a` (almond croissant)
- banana-bread: `photo-1606101205091-13bd1e6c4f01` (banana bread loaf)

### MenuItem.astro refactor
Phase 3's `MenuItem.astro` accepted props `(name, description, price, imageStyle)`. Phase 4 changes the prop signature to accept a typed `entry: CollectionEntry<'menu'>`. The component:
- Reads `entry.data.{name, description, price, currency, image}`
- Renders Astro `<Image src={entry.data.image} alt={entry.data.name} width={400} height={300} />`
- Drops the inline-style gradient and the `::after` overlay (no longer needed with real photos)
- Preserves the hover lift, card border, padding, focus-visible ring scaffolding
- Is the SINGLE component used on both home strip and `/menu` (MENU-05)

### Out-of-scope for Phase 4 (deferred)
- Per-item OG images, JSON-LD product schema → Phase 6
- "Add to cart" or any e-commerce → never (PROJECT.md scope)
- "Out of stock" / availability flags → v1.x
- Allergen / dietary tags → v1.x
- Internationalization / multi-currency display → v1.x
</decisions>

<canonical_refs>
## Canonical References

### Project context
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` (MENU-01..05), `.planning/ROADMAP.md`

### Research
- `.planning/research/STACK.md` — Confirms Astro 5 content collections + `glob()` loader as the v5 idiomatic pattern. Sharp is bundled by Astro, no separate install
- `.planning/research/PITFALLS.md` — Pitfall 2 (dynamic class names purged in production), Pitfall 7 (committing too much), Pitfall 11 (image attribution), Pitfall 14 (alt text)

### Source of truth for content
- `archive/index.prototype.html` lines 71-106 (the 4 dish entries that get ported to markdown)
- `archive/styles.prototype.css` lines 280-340 (menu grid + dish card layout, already implemented in Phase 3)

### Components already built (Phase 3)
- `src/components/MenuItem.astro` (refactored in Phase 4 to accept a collection entry)
- `src/components/SectionHead.astro` (used by the new `/menu` page header)
- `src/pages/index.astro` (refactored in Plan 04-02 to use `getCollection`)

### Astro 5 docs (read by planner if uncertain)
- https://docs.astro.build/en/guides/content-collections/ (loader API, schema, image() helper)
- https://docs.astro.build/en/guides/images/ (Astro `<Image>` component)
</canonical_refs>

<specifics>
## Specifics

### Files Phase 4 creates
- `src/content.config.ts` — Zod schema for the menu collection
- `src/content/menu/house-espresso.md`
- `src/content/menu/cortado.md`
- `src/content/menu/single-origin-pour-over.md`
- `src/content/menu/flat-white.md`
- `src/content/menu/almond-croissant.md`
- `src/content/menu/banana-bread.md`
- `src/assets/menu/espresso.jpg`
- `src/assets/menu/cortado.jpg`
- `src/assets/menu/pour-over.jpg`
- `src/assets/menu/flat-white.jpg`
- `src/assets/menu/croissant.jpg`
- `src/assets/menu/banana-bread.jpg`
- `src/pages/menu.astro` — full menu page

### Files Phase 4 modifies
- `src/components/MenuItem.astro` — refactor to accept a typed collection entry
- `src/pages/index.astro` — replace hardcoded `featuredMenu` array with `await getCollection('menu', ({ data }) => data.featured)`

### Plan split
- **Plan 04-01**: Content collection (schema + 6 markdown files + 6 images) + MenuItem refactor
- **Plan 04-02**: `/menu` page (groups by category, sorts by order) + home strip refactor + production verification
</specifics>

<deferred>
## Deferred

- Per-item OG images, JSON-LD product schema → Phase 6
- 404 handling for nonexistent menu slugs → Phase 6 (404.astro)
- Real Roast House brand photographs → never (fictional brand, Unsplash is the brand asset library)
- Pricing in multiple currencies → v1.x
- Allergens / dietary tags → v1.x
- "Add to cart" / e-commerce → never (PROJECT.md scope)
</deferred>

---

*Phase: 04-menu-content-collection*
*Context gathered: 2026-05-02*
