# Remaining Todos

Cross-session pending items. Updated by `.skills/checkpoint.md` and `.skills/session-end.md`.

## 2026-05-02 session end

### Next concrete action
Open Terminal, `cd ~/sites/coffee-shop`, run `claude`, then `/gsd-resume-work`. Once context is restored, run `/gsd-plan-phase 1` to break Phase 1 (Scaffold) into atomic tasks. Then `/gsd-execute-phase 1` to scaffold the Astro project.

### Phase 1 (Scaffold) prep notes
- Phase 1 plan 01-01 will run `npm create astro@latest .` interactively. When prompted: pick the **Empty** template, **TypeScript Strict** mode, install dependencies, no git (we already initialized git).
- Phase 1 plan 01-02 will install Tailwind v4 via `@tailwindcss/vite` (NOT `@astrojs/tailwind`, which is the v3 legacy path), wire `@import "tailwindcss";` into `src/styles/global.css`, install Fontsource fonts, and verify with `npm run build && npm run preview`.

### Watch items (from PITFALLS.md)
- Astro's `npm create astro@latest .` will scaffold inside the existing `coffee-shop/` directory. Confirm `.gitignore` does not get clobbered and `node_modules/` does not end up in the next commit.
- Move `index.html` and `styles.css` to `archive/` before scaffolding Astro to keep the prototype as a visual reference (per SETUP-02).
- After install, run `npm run dev`, render a placeholder Tailwind utility, then run `npm run build && npm run preview` to confirm production build does not strip styles.

### Open questions for later phases
- Phase 5: confirm Journal vs Beans pick. (Recommendation: Journal.)
- Phase 6: confirm Netlify vs Vercel for hosting. (Recommendation: Netlify.)
- Phase 6: decide whether to ship v1 with cookieless analytics (Cloudflare Web Analytics) or no analytics. (Recommendation: none for v1, with a one-line note in the README.)

### Carryover from prior project-level open threads (not Roast House specific)
- Lumen Landing (`~/sites/landing-page/`): still untouched static prototype. No active plan.
- Obsidian community plugins (Dataview, Templater, Calendar, Homepage): not installed yet, requires UI clicks.
- `ui-ux-pro-max-skill` Claude marketplace plugin: marketplace added, plugin install pending via `/plugin`.
- Obsidian default folders: attachments folder not pointed at `Attachments/`, templates folder not pointed at `Templates/`. UI clicks.
