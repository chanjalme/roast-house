# Phase 1: Scaffold — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md + research/

<domain>
## Phase Boundary

Phase 1 produces a working Astro 5 + Tailwind v4 baseline at `~/sites/coffee-shop/`, with the prototype archived, one styled placeholder page rendering on `npm run dev`, the production build verified via `npm run preview`, and a clean first commit free of `node_modules/`.

Phase 1 does NOT touch design tokens, header, footer, content, page routing beyond the placeholder home page. That's Phase 2.
</domain>

<decisions>
## Implementation Decisions

### Locked from PROJECT.md / research
- Astro 5.x (latest 5.x at install time) as the framework, scaffolded with `npm create astro@latest`
- Template: **Empty / minimal** (smallest baseline, no demo content to delete later)
- TypeScript: **Strict** (PROJECT.md skill-level constraint, plus matches Astro's recommended)
- Install dependencies during scaffold (no manual `npm install` later)
- No `--git` flag passed to Astro scaffold (this repo already has `git`; do not let Astro reinitialize)
- Tailwind CSS v4.x via `@tailwindcss/vite` plugin (NOT `@astrojs/tailwind`, which is v3-legacy)
- Tailwind config is CSS-first via `@theme { ... }` in `src/styles/global.css`, no `tailwind.config.js`
- Self-hosted fonts via `@fontsource-variable/fraunces` and `@fontsource-variable/inter` (font theme tokens deferred to Phase 2)

### Locked from REQUIREMENTS.md
- SETUP-01: Astro 5 scaffolded, deps installed
- SETUP-02: Prototype `index.html` + `styles.css` moved (not deleted) to `archive/`
- SETUP-03: Tailwind v4 wired via `@tailwindcss/vite` + `@import "tailwindcss";` in `src/styles/global.css`
- SETUP-04: A test Tailwind utility renders in dev AND survives `npm run build && npm run preview`
- SETUP-05: `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.env`; first scaffolded commit excludes `node_modules/`
- SETUP-06: Fontsource font packages installed and importable

### Claude's discretion
- Exact `astro.config.mjs` structure (use the example from `.planning/research/STACK.md`)
- Whether to add `astro-icon` and `@astrojs/sitemap` now or in Phase 2 / 6 (recommendation: defer both, install only what Phase 1 needs)
- Whether to install Prettier plugins now or in Phase 7 (recommendation: defer to Phase 7)
- Exact placeholder content for `src/pages/index.astro` (a single `<h1>Roast House</h1>` and one Tailwind utility is enough; design happens in Phase 2)
</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project context
- `.planning/PROJECT.md` — locked stack, audience, constraints
- `.planning/REQUIREMENTS.md` — SETUP-01 through SETUP-06 with acceptance criteria
- `.planning/ROADMAP.md` — Phase 1 success criteria
- `.planning/STATE.md` — current position

### Research
- `.planning/research/STACK.md` — exact install commands, version pins, what NOT to use, Tailwind v4 install path verified live
- `.planning/research/PITFALLS.md` — Pitfalls 1, 2, 7, 8 are Phase 1 critical (v3 vs v4 setup, dynamic class names, node_modules in git, dev-vs-prod surprises)
- `.planning/research/ARCHITECTURE.md` — folder layout (src/pages, src/layouts, src/components, src/content, src/data, src/assets, src/styles, public/) and Phase A "Scaffold" deliverable definition

### Governance
- `AGENT.md` — agent constitution, atomic commit rule
- `.rules/operations.md` — git discipline, commit format, behavior rules
- `.rules/safety.md` — destructive command blocks
</canonical_refs>

<specifics>
## Specific Ideas

### Existing files in the project root that scaffolding must NOT clobber
- `.git/`
- `.planning/` (PROJECT.md, REQUIREMENTS.md, ROADMAP.md, STATE.md, config.json, research/, phases/01-scaffold/)
- `AGENT.md`, `MEMORY.md`, `CLAUDE.md`
- `.rules/`, `.skills/`, `governance/`, `memory/`

### Files that scaffolding will create at root (none should pre-exist after archive step)
- `package.json`, `package-lock.json`, `node_modules/`
- `astro.config.mjs`, `tsconfig.json`
- `src/`, `public/`
- `.gitignore` (Astro's template includes `node_modules/`, `dist/`, `.astro/`, `.env`)
- `README.md` (Astro creates one — we'll let it stand for now and replace in Phase 7)
- `.vscode/` (Astro adds editor recommendations — keep)

### Existing prototype files (moved before scaffold)
- `index.html` → `archive/index.prototype.html`
- `styles.css` → `archive/styles.prototype.css`

### Concrete commands to use
```bash
# Plan 01-01
git mv index.html archive/index.prototype.html
git mv styles.css archive/styles.prototype.css
npm create astro@latest . -- --template minimal --typescript strict --install --no-git --skip-houston --yes
# (if the create script still prompts about non-empty directory, accept; nothing it creates conflicts with existing files)

# Plan 01-02
npm install tailwindcss @tailwindcss/vite
npm install @fontsource-variable/fraunces @fontsource-variable/inter
# Then edit astro.config.mjs to add the tailwindcss() Vite plugin
# Then create src/styles/global.css with `@import "tailwindcss";`
# Then wire global.css into src/layouts/Layout.astro
# Then add a test Tailwind utility to src/pages/index.astro
npm run dev   # verify utility renders in browser at http://localhost:4321
npm run build && npm run preview   # verify utility survives production build
```
</specifics>

<deferred>
## Deferred Ideas

- Design tokens (`@theme { ... }` for palette, fonts) — Phase 2
- Header / Footer / BaseLayout content — Phase 2
- `@astrojs/sitemap` integration — Phase 6 (with the rest of SEO)
- `astro-icon` integration — optional polish, Phase 6 or skip
- Prettier + plugins — Phase 7 (final polish)
- Real page content (Home hero, etc.) — Phase 3
- Mobile menu — Phase 2 (Header) and Phase 3 (Home page)
- Image optimization usage — Phase 5 (Gallery)
</deferred>

---

*Phase: 01-scaffold*
*Context gathered: 2026-05-02*
