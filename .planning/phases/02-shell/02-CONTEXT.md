# Phase 2: Shell — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md + research/ + archive/styles.prototype.css

<domain>
## Phase Boundary

Phase 2 builds the layout shell: a single `BaseLayout.astro` that every future page wraps in, the brand `@theme` tokens (palette + font stacks) declared once in `src/styles/global.css`, the `Header` and `Footer` components, the `SectionHead` reusable, and `src/data/{site,nav,hours}.ts` as the single source of truth for site-wide content.

Phase 2 does NOT implement the home page hero, menu cards, story copy, etc. That's Phase 3. Phase 2 produces a layout shell that an empty page wraps in and renders with proper chrome.
</domain>

<decisions>
## Implementation Decisions

### Locked from PROJECT.md / research / prototype
- Single `BaseLayout.astro` for the whole site (Pattern 1 from ARCHITECTURE.md)
- Tailwind v4 `@theme` declared in CSS (no `tailwind.config.js`)
- Self-host Fraunces + Inter via `@fontsource-variable/*` (already installed in Phase 1)
- Mobile menu: disclosure pattern using `<details>`/`<summary>` (no JS needed, keyboard accessible by default)
- Header layout: brand on left, nav center/right, "Find us" CTA far right
- Footer layout: brand top-left, copyright center, social links right (matches prototype)
- Footer "social" links use real placeholder URLs to Instagram/Facebook home pages, NOT `href="#"`

### Palette tokens (ported exactly from `archive/styles.prototype.css`)
- `--color-bg: #f5ede1`
- `--color-bg-warm: #f0e2cd`
- `--color-paper: #fbf6ee`
- `--color-espresso: #2b1a12`
- `--color-coffee: #4a2e1f`
- `--color-copper: #b86b3a`
- `--color-copper-2: #9c5023`
- `--color-cream: #efddc1`
- `--color-foam: #f9efd9`
- `--color-text: #2a1a12`
- `--color-text-muted: #6a5443`
- `--radius-card: 18px`

### Font tokens
- `--font-serif: "Fraunces Variable", Georgia, "Times New Roman", serif`
- `--font-sans: "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

### Site data (locked from prototype)
- Site name: `Roast House`
- Tagline: `Slow coffee, made with care.`
- Address: `42 Mahogany Street, Poblacion, Makati City, Metro Manila, Philippines`
- Phone: `(02) 8123 4567`
- Email: `hello@roasthouse.ph`
- Hours: Mon-Fri 7:00-18:00, Sat 8:00-19:00, Sun 8:00-16:00
- Social: Instagram (@roasthouse fictional), Facebook (placeholder), Careers page (placeholder)

### Nav structure (5 links)
- Home → `/`
- Menu → `/menu`
- Story → `/story`
- Visit → `/visit`
- Journal → `/journal` (per FEATURES.md fifth-page recommendation)

### Claude's discretion
- Exact text size in the brand mark (prototype uses 22px serif)
- Whether to inline the body radial gradients in Phase 2 (recommendation: yes, in `Layout.astro`'s body class via Tailwind arbitrary values)
- Whether SectionHead is built in this phase or deferred to Phase 3 (recommendation: build now since SHELL-05 calls for it; it's tiny)
</decisions>

<canonical_refs>
## Canonical References

### Project context
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/STATE.md`

### Research
- `.planning/research/STACK.md` — `@theme` config example, Fontsource import path
- `.planning/research/ARCHITECTURE.md` — Pattern 1 (layout) and Pattern 2 (`@theme` tokens), folder layout
- `.planning/research/PITFALLS.md` — Pitfall 3 (FOUT/FOIT, font preload), Pitfall 5 (color contrast in warm palette), Pitfall 12 (layouts misused), Pitfall 13 (mobile menu missing)

### Source of truth for content
- `archive/styles.prototype.css` — palette values, type pairing, base layout patterns
- `archive/index.prototype.html` — header/footer structure, nav links, content used in src/data/

### Governance
- `AGENT.md`, `.rules/coding.md` (Tailwind v4 conventions), `.rules/operations.md`
</canonical_refs>

<specifics>
## Specific Ideas

### Files Phase 2 creates
- `src/layouts/BaseLayout.astro` (replaces Phase 1's minimal `Layout.astro` — rename or extend)
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/components/SectionHead.astro`
- `src/data/site.ts`
- `src/data/nav.ts`
- `src/data/hours.ts`

### Files Phase 2 modifies
- `src/styles/global.css` — add `@theme` tokens + Fontsource imports
- `src/pages/index.astro` — wrap in BaseLayout (if renamed) and replace canary heading with a "Phase 2 shell preview" message that uses the new theme tokens

### Mobile menu (disclosure pattern, no JS)
```astro
<details class="md:hidden">
  <summary class="cursor-pointer p-3 -m-3" aria-label="Toggle navigation">
    <span aria-hidden="true">☰</span>
  </summary>
  <ul class="mt-2 grid gap-2">
    <!-- nav links -->
  </ul>
</details>
<!-- desktop nav: hidden on mobile, shown on md+ -->
<ul class="hidden md:flex gap-7 ...">
  <!-- nav links -->
</ul>
```

This is keyboard-accessible by default: Tab focuses the `<summary>`, Enter/Space toggles, Escape doesn't close (but tab-out moves focus naturally). Browser-native, no scripting.
</specifics>

<deferred>
## Deferred

- Hero with cup illustration → Phase 3
- Menu grid, story, quote, visit sections → Phase 3
- Per-page meta props (title, description, OG) → Phase 6 (added to BaseLayout shell here as accepted props, but only one page uses them in Phase 2)
- LocalBusiness JSON-LD → Phase 6
- Sitemap, robots.txt → Phase 6
- Content collections (menu, journal) → Phase 4 / 5
</deferred>

---

*Phase: 02-shell*
*Context gathered: 2026-05-02*
