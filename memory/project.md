---
type: project-memory
updated: 2026-05-02
---

# Project Memory

Living state of Roast House. Updated at session-end and at meaningful events.

## Current focus
GSD setup phase. Research running in parallel (Stack, Features, Architecture, Pitfalls). Roadmap and Phase 1 plan still pending.

## Locked decisions
- Multi-page Astro + Tailwind rebuild of the existing single-page prototype.
- Fictional brand kept as-is (Manila coffee shop, Poblacion Makati, fictional menu and lore).
- Audience: international freelance clients + junior frontend hiring managers.
- Free-tier hosting only (Netlify or Vercel TBD).
- No JS framework beyond Astro components unless required for one specific feature.
- Lighthouse target: ≥ 90 in all four categories.

## Open questions / blockers
- Netlify vs Vercel — pending stack research output.
- Image strategy: Astro Image component vs static `public/` files — pending architecture research.
- Font loading strategy (self-host vs Google Fonts) — pending stack research.

## Near-term goals
1. Research synthesis → REQUIREMENTS.md → ROADMAP.md (this session).
2. Phase 1 plan + execution: scaffold Astro project, install Tailwind, port the existing single-page content into a `Layout.astro` + `index.astro`. Match the prototype visually before adding pages.

## Important context
- The existing prototype (`index.html`, `styles.css`) is the visual + content reference. The rebuild ports the design. It does not redesign.
- Project root: `/Users/chanjalme/sites/coffee-shop`.
- Git is initialized; first commit is the prototype.
