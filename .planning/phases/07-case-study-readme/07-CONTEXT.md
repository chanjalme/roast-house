# Phase 7: Case Study README — Context

**Gathered:** 2026-05-02
**Status:** Ready for planning
**Source:** Authored inline by orchestrator from PROJECT.md + REQUIREMENTS.md (DOCS-01) + ROADMAP.md

<domain>
## Phase Boundary

Phase 7 replaces the deploy-stub `README.md` with a real portfolio case study. The README is the artifact a hiring manager or freelance client lands on when they hit the GitHub repo. It needs to communicate, in the builder's voice, what was built, why, and what was learned, supported by mobile + desktop screenshots and the Lighthouse scores.

Phase 7 does NOT add new pages, new content, or new features. It does not touch the deployed site beyond updating screenshots-of-record. The site is already live at https://roast-house.netlify.app and Lighthouse-verified at >=90 across all four categories.
</domain>

<decisions>
## Implementation Decisions

### Voice
First-person plural ("we built X") OR first-person singular ("I built X"). The builder is Christian Jalme. Roast House itself is fictional, but the build is real. The README should make that distinction clear without belaboring it.

Decision: First-person singular ("I built", "I learned"). Hiring managers know these are portfolio projects. Owning the work is more useful than hiding behind brand voice.

### Sections
1. Hero block: name, one-liner, live URL, repo URL
2. Screenshots (mobile + desktop, side-by-side or stacked)
3. Lighthouse scores (table)
4. The brief: what the project is, who it's for
5. Stack: short table (Astro 5, Tailwind 4, Fontsource, Netlify)
6. What was built: bullet list of phases / capabilities
7. What was learned: 3-5 honest takeaways from the build
8. Local development: 3 commands
9. Project structure: short ASCII tree of `src/`
10. Credits: Unsplash links + "Built by Christian Jalme"

### Screenshots
- Mobile: 375x812 (iPhone X size, the Lighthouse mobile default)
- Desktop: 1440x900 (typical laptop)
- Capture the home page (hero is the brand's first impression). Could add a menu page or story page screenshot too if there's room.
- Use Chrome headless to capture programmatically (deterministic + reproducible). Save as PNG to `docs/screenshots/`.

### Lighthouse table
Source the scores from the audit we already ran. Both `docs/lighthouse/mobile.html` and `docs/lighthouse/desktop.html` are committed. Link both from the README.

### Out-of-scope for Phase 7
- Custom domain (user-driven, after this)
- Analytics setup (out of PROJECT.md scope)
- Video walkthrough / GIF (nice-to-have, not in DOCS-01)
- Full design system page / Storybook (overkill for a 5-page site)

</decisions>

<canonical_refs>
## Canonical References
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` (DOCS-01), `.planning/ROADMAP.md`
- `docs/lighthouse/{mobile,desktop}.html` — Lighthouse reports already committed
- The deploy-stub `README.md` (gets replaced)
- Live URL: https://roast-house.netlify.app
- Repo URL: https://github.com/chanjalme/roast-house
</canonical_refs>

<specifics>
## Specifics

### Files Phase 7 creates
- `docs/screenshots/home-mobile.png`
- `docs/screenshots/home-desktop.png`
- (Optional) `docs/screenshots/menu-desktop.png`, `docs/screenshots/story-desktop.png`

### Files Phase 7 modifies
- `README.md` — replaces the deploy-stub with a case study

### Plan split
- **Plan 07-01**: Capture screenshots + author full case-study README + commit + final push to deploy
</specifics>

<deferred>
## Deferred
- Custom domain
- Analytics
- Video walkthrough
- Storybook / design system docs
</deferred>

---

*Phase: 07-case-study-readme*
*Context gathered: 2026-05-02*
