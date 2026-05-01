<!-- GSD:project-start source:PROJECT.md -->
## Project

**Roast House**

A fictional Manila coffee shop's marketing website, rebuilt from a single static HTML page into a polished multi-page Astro + Tailwind CSS site. It's a learning project for the builder (Christian, beginner web dev) and a portfolio piece aimed at international freelance clients and junior frontend hiring managers.

The shop itself stays fictional. The site quality has to feel real.

**Core Value:** A live, deployed Roast House site that demonstrates clean, modern, accessible web design and gives the builder hands-on Astro + Tailwind fluency. Everything else can shift; this cannot.

### Constraints

- **Tech stack**: Astro + Tailwind CSS only. No React, Vue, Svelte islands unless one specific feature can't be done otherwise (must be justified in a Key Decision).
- **Hosting**: Netlify or Vercel free tier. No paid services.
- **Budget**: Zero dollars. Free tools, free fonts, free hosting, free image sources.
- **Timeline**: No external deadline. The builder paces it. Sessions are short and broken up; the workflow has to survive context resets, which is why GSD + governance is in use.
- **Skill level**: Builder is a beginner. Plans must be small, atomic, and verifiable in a browser at each step. Tasks that say "set up Astro" must include the actual commands.
- **Browsers**: Last two major versions of Chrome, Safari, Firefox, Edge. No IE, no legacy.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Context Anchor
## Recommended Stack
### Core
| Technology | Version | Purpose | Why for a beginner |
|------------|---------|---------|--------------------|
| Astro | `^5.x` | Static site generator, page routing, content collections, image optimization | Closest mental model to the existing HTML/CSS prototype. `.astro` files are HTML with frontmatter, no React required. File-based routing means `src/pages/menu.astro` is `/menu`, no config. Output is plain HTML. |
| Tailwind CSS | `^4.2.x` | All styling, replaces `styles.css` | Verified current. Utility-first removes naming overhead. The existing palette and type scale port cleanly to `@theme` tokens. v4's CSS-first config is simpler than v3's `tailwind.config.js`. |
| `@tailwindcss/vite` | `^4.2.x` | Tailwind integration for Astro's Vite pipeline | Verified current. This is the official 2026 install path. Replaces the legacy `@astrojs/tailwind` integration. One plugin in `astro.config.mjs`, one `@import "tailwindcss";` line. |
| Node.js | `^20.x` LTS or `^22.x` LTS | Runtime for build and dev server | Astro 5 requires Node 18.20+, 20+, or 22+. Pick the active LTS. |
### Supporting libraries
| Library | Version | Purpose | When to add |
|---------|---------|---------|-------------|
| `@astrojs/sitemap` | `^3.x` | Auto-generates `sitemap-index.xml` and `sitemap-0.xml` at build time | Always. PROJECT.md SEO requirement. |
| `astro-icon` | `^1.x` | Inline SVG icons from Iconify sets (Lucide, Heroicons, Phosphor) | Optional. Replace prototype's emoji glyphs in the strip section with crisp SVGs that match the editorial aesthetic. Keep emojis if not. |
| Sharp | bundled by Astro 5 | Image optimization for `<Image />` and `<Picture />` | No manual install. |
| `@fontsource-variable/fraunces` | latest | Self-host Fraunces variable font | Replace the Google Fonts CDN link from prototype for cleaner Lighthouse and no third-party DNS. |
| `@fontsource-variable/inter` | latest | Self-host Inter variable font | Same reason. |
### Dev tooling
| Tool | Purpose | Notes |
|------|---------|-------|
| Prettier + `prettier-plugin-astro` | Format `.astro`, `.md`, `.css`, `.json` consistently | `.prettierrc` with `{"plugins": ["prettier-plugin-astro"]}`. |
| `prettier-plugin-tailwindcss` | Auto-sort Tailwind utility classes in canonical order | Saves diff noise. Use `^0.6` or newer for Tailwind v4. |
| Astro VS Code extension | `.astro` syntax highlighting, IntelliSense | Editor-only. By `astro-build`. |
| Tailwind CSS IntelliSense (VS Code) | Class autocomplete, hover previews, color swatches | Editor-only. |
| Lighthouse (Chrome DevTools) | Score Performance / A11y / Best Practices / SEO | Built into Chrome. Required to enforce the >=90 PROJECT.md gate. |
### Hosting
## Installation
# Scaffold Astro
# Choose: "Empty" template, TypeScript "Strict", install dependencies
# Install Tailwind v4 with the Vite plugin
# Astro integrations
# Icons (optional)
# Dev tooling
# Self-host fonts
### Wire-up
## Fonts
## Images
## Content Collections
## Tailwind plugins
## Alternatives considered
| Recommended | Alternative | When alternative would win |
|-------------|-------------|----------------------------|
| Astro 5 | Eleventy | Builder wanted Nunjucks/Liquid templating. Loses Tailwind v4 first-party DX, content collections type safety. |
| Astro 5 | Next.js App Router | Builder needed real auth, DB-backed pages, ISR. None in scope; Next.js heavier than the problem. |
| Tailwind v4 | Plain CSS | PROJECT.md picked Tailwind for the in-demand styling skill. Settled. |
| Self-hosted fonts | Google Fonts CDN | Faster to ship but third-party DNS hit hurts Lighthouse. |
| Local Unsplash + `<Image />` | Remote URLs through Astro image service | Photos are fixed brand assets, not dynamic. Local wins. |
| Netlify | Vercel | Builder already has Vercel account, or wants its ecosystem. |
| Netlify | Cloudflare Pages | Hitting Netlify bandwidth (won't happen). Cloudflare's dashboard is denser. |
## What NOT to use
| Avoid | Reason | Use instead |
|-------|--------|-------------|
| `@astrojs/tailwind` (legacy) | Tied to Tailwind v3 PostCSS pipeline. Conflicts with v4. | `@tailwindcss/vite`. |
| `tailwind.config.js` | Tailwind v4 moved to CSS-first `@theme`. JS config still works but is no longer idiomatic. | `@theme { --color-... }` in `global.css`. |
| React, Vue, Svelte islands | PROJECT.md constraint: no JS framework beyond Astro components unless required for one specific feature. | Plain `.astro` components with props, slots, scoped styles. |
| GSAP, Framer Motion, AOS, Lenis | PROJECT.md out-of-scope. 20–100 KB JS for an effect Tailwind utilities cover. | `transition-*`, `duration-*`, `ease-*`, `hover:*`, `focus:*`. Custom `@keyframes` for bespoke. |
| CSS-in-JS (Emotion, styled-components) | PROJECT.md key decision against. Runtime, SSR fights, slow at scale. | Tailwind utility classes, scoped `<style>` blocks. |
| Real CMS (Contentful, Sanity, Storyblok, Strapi, WP headless) | PROJECT.md out-of-scope. Adds API auth, build-time fetch, service dependency. | Markdown files in `src/content/menu/` + content collections. |
| Bootstrap, Bulma, Foundation | Generic look hard to customize. PROJECT.md commits to Tailwind. | Tailwind v4. |
| `axios`, `node-fetch` | No network calls in scope. | Native `fetch` if ever needed. |
| `react-router` and friends | Astro file-based routing is the routing system. | `src/pages/visit.astro` becomes `/visit`. |
| Newsletter providers | PROJECT.md out-of-scope. | Skip; Netlify Forms if a form lands later. |
| GA4, Plausible (paid), Meta Pixel | Not in PROJECT.md scope; Lighthouse penalizes third-party scripts. | Add later only if needed. Cookieless options (Cloudflare Web Analytics) preferred. |
| Live Google Maps iframe | ~300 KB Google JS, tanks Lighthouse. | Static map image + "Open in Google Maps" link. |
## Variants
## Version compatibility
| Package | Compatible With | Notes |
|---------|-----------------|-------|
| `astro@5.x` | `@astrojs/sitemap@3.x`, `@tailwindcss/vite@4.2.x`, `astro-icon@1.x`, Node 18.20+/20+/22+ | All same modern wave. |
| `tailwindcss@4.2.x` | `@tailwindcss/vite@4.2.x` | Plugin and engine should match major + minor. |
| `prettier-plugin-tailwindcss@^0.6` | Tailwind v4 | Older `0.4.x` targets v3 only. |
| Fontsource variable fonts | Any modern bundler | Variable axes mean one file covers all weights. |
## Sources
- WebFetch verified live during research: `https://tailwindcss.com/docs/installation/framework-guides/astro` confirmed Tailwind v4.2 + `@tailwindcss/vite` as the current Astro install path.
- Training data through January 2026: Astro 5.x release line, `@astrojs/sitemap` v3, `astro-icon` v1, Astro Content Collections (stable), Astro Fonts API (experimental late 2024, stability uncertain at May 2026).
- PROJECT.md scope and constraints.
- Existing prototype (`index.html`, `styles.css`).
## Confidence summary
| Recommendation | Confidence |
|----------------|------------|
| Astro 5.x as framework | HIGH (PROJECT.md mandate) |
| Tailwind v4.2 + `@tailwindcss/vite` | HIGH (verified live) |
| `@astrojs/sitemap` for sitemap | HIGH |
| Netlify over Vercel | MEDIUM (tiebreaker is beginner UX) |
| Fontsource for self-hosted fonts | HIGH |
| Astro Fonts API as alternative | MEDIUM (stability unclear) |
| Local Unsplash + `<Image />` | HIGH |
| `astro-icon` | MEDIUM (optional) |
| Skip all Tailwind plugins by default | HIGH |
| Each "What NOT to Use" entry | HIGH (traces to verified conflict or PROJECT.md scope) |
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
