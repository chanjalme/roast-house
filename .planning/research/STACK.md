# Stack Research

**Domain:** Static brand marketing site (small multi-page, fictional coffee shop, portfolio-grade)
**Researched:** 2026-05-02
**Confidence:** HIGH on Astro 5 + Tailwind v4 core (Tailwind official Astro install path verified live during research). MEDIUM on auxiliary integration versions (training data, January 2026 cutoff). Pin exact versions at install with `npm view <pkg> version`.

## Context Anchor

Builder is a beginner. Every decision below picks the simplest viable option that still produces a portfolio-grade result. No tool appears here unless it removes friction or earns its keep on Lighthouse, accessibility, or SEO. If something can be done with stock Astro + Tailwind, it is.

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

**Pick Netlify for Roast House.** Tiebreakers: simpler beginner UX, drag-and-drop deploy works as a fallback, dashboard surfaces deploy logs and form handlers without setup, free-tier bandwidth (100 GB/mo) more than covers a portfolio site, zero-config detects Astro, built-in form handling if a contact form ever lands. Vercel is functionally equivalent in build output; pick Vercel only if the builder already has a Vercel account or wants its ecosystem for a future Next.js project.

## Installation

Run from the project root after archiving (don't delete) the prototype `index.html` and `styles.css` so they remain a visual reference.

```bash
mkdir archive
git mv index.html archive/index.prototype.html
git mv styles.css archive/styles.prototype.css

# Scaffold Astro
npm create astro@latest .
# Choose: "Empty" template, TypeScript "Strict", install dependencies

# Install Tailwind v4 with the Vite plugin
npm install tailwindcss @tailwindcss/vite

# Astro integrations
npx astro add sitemap

# Icons (optional)
npm install astro-icon
npm install -D @iconify-json/lucide

# Dev tooling
npm install -D prettier prettier-plugin-astro prettier-plugin-tailwindcss

# Self-host fonts
npm install @fontsource-variable/fraunces @fontsource-variable/inter
```

### Wire-up

`astro.config.mjs`:
```javascript
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

export default defineConfig({
  site: "https://roasthouse.netlify.app",
  integrations: [sitemap(), icon()],
  vite: { plugins: [tailwindcss()] },
});
```

`src/styles/global.css`:
```css
@import "@fontsource-variable/fraunces";
@import "@fontsource-variable/inter";
@import "tailwindcss";

@theme {
  --color-bg: #f5ede1;
  --color-bg-warm: #f0e2cd;
  --color-paper: #fbf6ee;
  --color-espresso: #2b1a12;
  --color-coffee: #4a2e1f;
  --color-copper: #b86b3a;
  --color-copper-2: #9c5023;
  --color-cream: #efddc1;
  --color-foam: #f9efd9;
  --color-text: #2a1a12;
  --color-text-muted: #6a5443;

  --font-serif: "Fraunces Variable", Georgia, "Times New Roman", serif;
  --font-sans: "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  --radius-card: 18px;
}
```

Import once in `src/layouts/BaseLayout.astro` via `import "../styles/global.css";` in the frontmatter.

## Fonts

Recommended path is **Fontsource self-hosting** (npm-installed variable fonts). One file per family covers all weights, no third-party DNS, files are fingerprinted by Astro's build, fastest LCP. The Astro Fonts API (introduced experimental late 2024) is an alternative if it has gone stable in current 5.x; verify at install. Do not keep the Google Fonts CDN `<link>` long-term: extra DNS resolution and TLS handshake before render-blocking CSS.

## Images

Strategy: **download Unsplash photos to `src/assets/`, render with Astro's `<Image />`** component. Astro converts to AVIF/WebP, generates responsive `srcset`, and hashes filenames for long cache. Remote-loading from Unsplash is supported but Unsplash URLs are not stable forever and require `image.domains` config plus build-time fetch. Local is reproducible.

For the hero, keep the existing CSS coffee cup illustration as a brand asset. Convert to a `Cup.astro` component with Tailwind-equivalent classes or scoped `<style>`.

For the menu cards, replace the prototype's CSS gradient placeholders (`.dish-1` through `.dish-4`) with small Unsplash close-ups using the same `<Image />` approach.

## Content Collections

Use for **menu items only**. Schema:

```typescript
// src/content.config.ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const menu = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/menu" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    price: z.string(),
    description: z.string(),
    image: image().optional(),
    order: z.number(),
    category: z.enum(["espresso", "milk", "pour-over", "pastry"]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { menu };
```

Skip for the Story page, Visit page, Home hero copy. These are one-offs; hardcode in the `.astro` file. Adding a content collection layer for "the about page" is bureaucracy.

## Tailwind plugins

Default: install zero. Add `@tailwindcss/typography` if and only if a Journal page lands in scope. Skip `@tailwindcss/forms` (no real forms). Skip `@tailwindcss/aspect-ratio` (Tailwind v4 has it built-in). Skip container-queries unless a real layout problem appears.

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

**If fifth page is "Our Beans":** Single Astro page (`src/pages/beans.astro`), content hardcoded or in a small content collection. No new deps.

**If fifth page is "Journal":** Add `@tailwindcss/typography` for `prose`. Add a `journal` content collection. Generate per-post pages with `[...slug].astro`. Optional `@astrojs/rss`.

**If a contact form gets added:** Use Netlify Forms (`<form name="contact" netlify>` plus `data-netlify="true"`). Zero JS, free. Skip on Vercel; use a `mailto:` link or Formspree.

## Version compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| `astro@5.x` | `@astrojs/sitemap@3.x`, `@tailwindcss/vite@4.2.x`, `astro-icon@1.x`, Node 18.20+/20+/22+ | All same modern wave. |
| `tailwindcss@4.2.x` | `@tailwindcss/vite@4.2.x` | Plugin and engine should match major + minor. |
| `prettier-plugin-tailwindcss@^0.6` | Tailwind v4 | Older `0.4.x` targets v3 only. |
| Fontsource variable fonts | Any modern bundler | Variable axes mean one file covers all weights. |

Pin lockfile, commit it, let Netlify or Vercel restore the exact tree.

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

---
*Stack research for: static brand marketing site (Astro 5 + Tailwind v4)*
*Researched: 2026-05-02*
