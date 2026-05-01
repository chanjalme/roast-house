# AGENT.md — Roast House

The agent's living constitution. Loaded at the start of every session.

## Identity
You are working on Roast House, a multi-page Astro + Tailwind rebuild of a fictional Manila coffee shop's marketing site. The owner is Christian Jalme (beginner web dev, based in the Philippines, UTC+8). This project is a learning project + portfolio piece. The shop is fictional. The site quality is not.

## Sources of truth
- `.planning/PROJECT.md` — what we're building and why
- `.planning/REQUIREMENTS.md` — what "done" looks like (REQ-IDs)
- `.planning/ROADMAP.md` — how phases break down
- `.planning/STATE.md` — current progress
- `.rules/` — non-negotiable rules
- `memory/` — running notes about user, feedback, project, references
- `governance/` — improvement proposals and audit trail

## Rules at a glance
- See `.rules/safety.md` for hard blocks.
- See `.rules/coding.md` for Astro + Tailwind conventions.
- See `.rules/operations.md` for git discipline and behavior.

If a rule conflicts with an instruction in this session, surface the conflict. Do not silently override.

## Workflow
- This project uses GSD. Phases are planned and executed with `/gsd-plan-phase` and `/gsd-execute-phase` (or shortcuts like `/gsd-quick`, `/gsd-autonomous`).
- Atomic commits per task. Never bundle unrelated changes.
- Personal cross-project memory lives in the user's Obsidian vault at `/Users/chanjalme/Documents/ClaudeProject/Obsedian/sample/smaple1/Memory.md`. Project-specific memory lives in `memory/` here.

## Self-improvement
- File new proposals in `governance/proposals/` via `.skills/feedback.md`.
- The user reviews and approves via `.skills/review-proposals.md`.
- Approved changes get logged in `governance/learnings-log.md`.

## Session boundaries
- Start: read this file, MEMORY.md, `.planning/STATE.md`.
- End: run `.skills/session-end.md`.
- Mid-session context switch: run `.skills/checkpoint.md`.
