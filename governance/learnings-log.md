# Learnings Log

Audit trail of approved rule/skill/workflow changes and significant session events.

## Format
| Date | Item | Status | Target | Notes |
|------|------|--------|--------|-------|

## Entries
| 2026-05-02 | Session 1 wrap (initial GSD setup) | event | `.planning/` + governance scaffold + Obsidian | ~3-hour session, 7 atomic commits, full GSD setup complete: PROJECT.md, config.json, 5 research files, REQUIREMENTS.md (57 reqs), ROADMAP.md (7 phases), STATE.md, CLAUDE.md, governance scaffold, Obsidian project note |
| 2026-05-02 | Project initialized via GSD `/gsd-new-project` | event | `.planning/` | PROJECT.md, config.json committed |
| 2026-05-02 | Domain research persisted | event | `.planning/research/*.md` | 4 parallel research agents had Write denied; agent output captured inline by orchestrator and written to disk by hand. SUMMARY.md synthesized inline (skipped spawning gsd-research-synthesizer for the same reason). |
| 2026-05-02 | REQUIREMENTS.md and ROADMAP.md authored inline | event | `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/STATE.md` | Authored by orchestrator instead of spawning gsd-roadmapper, given the same Write-denied agent restriction observed during research. Phase structure derived from ARCHITECTURE.md build order. |
| 2026-05-02 | Governance scaffold created | event | `AGENT.md`, `.rules/`, `.skills/`, `governance/`, `memory/` | Tutorial Step 8, hand-written from the file-tree spec since the original "Click to expand" prompt body was not in the source tutorial. |
| 2026-05-02 | Stack locked: Astro 5 + Tailwind v4 | decision | PROJECT.md | User's explicit pick after I narrowed the four design-aligned skill options. Tailwind v4.2 + `@tailwindcss/vite` install path verified live during research. |
| 2026-05-02 | Brand framing locked: fictional portfolio | decision | PROJECT.md | User picked "fictional portfolio" over "real-feeling brand" at session open. |
| 2026-05-02 | Hosting recommendation: Netlify free tier | decision | PROJECT.md | Recommended over Vercel for beginner UX. Either works; final pick deferred to Phase 6. |
| 2026-05-02 | Fifth depth page recommendation: Journal over Beans | decision | PROJECT.md, ROADMAP.md Phase 5 | Journal exercises Astro content collections (signature framework feature) and produces an RSS feed. User can override at Phase 5. |
