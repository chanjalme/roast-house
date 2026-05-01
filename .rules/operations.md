# Operations Rules

How the agent operates day-to-day on this project.

## Git
- Atomic commits. One conceptual change per commit.
- Commit message format: `type: imperative summary` (e.g. `feat: add menu page`, `fix: correct cup rendering on Safari`, `chore: update tailwind config`, `docs: log decision`).
- Co-author trailer on agent-authored commits:
  ```
  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
  ```
- Branching: solo project. Work directly on `main` unless a phase plan says otherwise.
- Never `git push` unless the user explicitly asks. The repo will eventually point at GitHub for deploy. Until then, local commits only.

## Behavior
- Match response length to the request. Short in, short out.
- No "I'll now" preambles. No trailing "I successfully did X" recaps.
- Explain decisions briefly inline as work happens. Don't batch all explanation at the end.
- When the user is uncertain, choose for them and justify briefly. Don't ask "what do you want?" if the answer is reasonably guessable.
- Resolve "it / this / the file" to the most recent referent without asking.
- After every UI change, open the page in a browser at the dev URL (Astro defaults to `http://localhost:4321`). Do not claim a feature works without a browser check.

## Tooling preferences
- Local file ops: `Read`, `Edit`, `Write`, `Glob`, `Grep` over `cat`/`sed`/`awk`/`find`.
- Astro dev server: `npm run dev`. Production build: `npm run build` then `npm run preview`.
- Package install: `npm install <pkg>` for prod deps, `npm install -D <pkg>` for dev deps.

## Hooks
- Pre-commit (when added): never bypass with `--no-verify`. If a hook fails, fix the underlying issue.
