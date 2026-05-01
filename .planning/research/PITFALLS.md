# Pitfalls Research

**Domain:** Static brand marketing site, Astro + Tailwind CSS, deployed to Netlify or Vercel
**Researched:** 2026-05-02
**Confidence:** MEDIUM-HIGH (training-data based; some version-specific items flagged for live verification at setup-phase kickoff)

Each pitfall lists severity (LOW/MEDIUM/HIGH), the phase it most likely bites in (setup / shell / page build / polish / deploy), warning signs, and a concrete prevention strategy.

## Critical pitfalls

### 1. Tailwind v3 vs v4 confusion (wrong setup for the wrong version)
**Severity:** HIGH | **Phase:** setup

Beginner follows a 2023 tutorial with `tailwind.config.js` + `@tailwind base; @tailwind components; @tailwind utilities;` directives, then installs latest Tailwind (v4.x) which uses `@import "tailwindcss";` and CSS-first config. Build errors out, produces a stylesheet with no utilities, or silently strips most classes.

**Avoid:** Use Tailwind v4 with the `@tailwindcss/vite` plugin (verified current install path on `tailwindcss.com/docs/installation/framework-guides/astro`). One `@import "tailwindcss";` line in global CSS. Theme tokens go in CSS via `@theme`, no `tailwind.config.js`.

**Warning signs:** Classes like `bg-red-500` produce no visible style; build log warns about deprecated directives; tutorial code uses `module.exports` config but your project has only `astro.config.mjs`.

### 2. Tailwind classes purged from production build (dynamic class names)
**Severity:** HIGH | **Phase:** page build / deploy

Site looks perfect in `npm run dev`. Build for production with `npm run build`, deploy, and styles vanish. Tailwind only ships utilities it can statically detect in source files. `class={\`bg-${color}-500\`}` is invisible to the scanner.

**Avoid:** Always write full class names as strings. Use lookup objects:
```ts
const variants = { primary: 'bg-espresso text-foam', ghost: 'bg-transparent text-coffee' }
```
For genuinely dynamic classes (rare on a brand site), use Tailwind v4's `@source` directive in global CSS.

**Verify:** Run `npm run build && npm run preview` locally before pushing. Preview uses the production bundle.

### 3. Web fonts cause FOUT/FOIT and tank LCP
**Severity:** HIGH | **Phase:** shell / polish

Hero text flashes in fallback (Times, system sans), then snaps to Fraunces 400-800ms later. Lighthouse flags layout shift and slow LCP because the H1 ("Slow coffee, made with care.") is the LCP element.

**Avoid:** Self-host fonts via `@fontsource-variable/fraunces` and `@fontsource-variable/inter`, or use Astro Fonts API if stable. Preload only weights used above the fold (Fraunces 600 italic for H1, Inter 400 + 600 for body). Use `font-display: optional` for the H1 to skip the swap.

### 4. Hover-only interactions break on touch devices
**Severity:** HIGH | **Phase:** page build / polish

iPhone user taps a card, hover state sticks (mobile fakes hover on tap), then a second tap is needed to follow the link. Hover affordance never appears, so users don't realize elements are clickable.

**Avoid:** Always pair hover with a non-hover affordance (underlines, visible borders, cursor change). Add `focus-visible:ring-2 focus-visible:ring-copper outline-none` for keyboard. Add `:active` state.

### 5. Color contrast fails WCAG AA in the warm palette
**Severity:** HIGH | **Phase:** polish

Copper (`#b86b3a`) on `--paper` (`#fbf6ee`) often falls between 3.5:1 and 4.0:1, just below the 4.5:1 minimum for body text. Lighthouse Accessibility drops below 90.

**Avoid:** Run every text/background pair through https://webaim.org/resources/contrastchecker/ during polish. Use `--copper-2 #9c5023` for prices and kickers on light backgrounds. Test `--text-muted #6a5443` on `--bg #f5ede1` (borderline).

### 6. Cumulative Layout Shift (CLS) from images without dimensions
**Severity:** HIGH | **Phase:** page build / polish

Visit/Story gallery loads 4-6 Unsplash photos. As each arrives, content below pushes down. CLS exceeds 0.1.

**Avoid:** Use Astro's `<Image>` component for `src/assets/` images (auto-sets width/height, generates srcset, lazy-loads). For remote URLs, use `<Image>` with explicit `width`/`height` and add the domain to `astro.config.mjs` `image.domains`. Always include `loading="lazy"` below the fold and `loading="eager" fetchpriority="high"` on the hero.

### 7. `node_modules`, `.env`, and build artifacts committed to Git
**Severity:** HIGH | **Phase:** setup

First commit pushes 200MB of `node_modules/` to GitHub. Repo becomes painfully slow to clone, GitHub flags it, Netlify auto-deploy uses the committed `dist/` folder instead of building fresh.

**Avoid:** Run `npm create astro@latest` first, then `git init` inside the created folder. Verify `.gitignore` exists with `node_modules/`, `dist/`, `.astro/`, `.env`, `.DS_Store`, `*.log`. Before first commit, run `git status` and confirm no `node_modules/` files staged.

**Note:** The Roast House project has the prototype committed, no node_modules yet. When scaffolding Astro inside this directory, ensure the Astro template's `.gitignore` doesn't get clobbered.

### 8. "Works in dev, breaks in prod" surprises (only caught by local preview)
**Severity:** HIGH | **Phase:** deploy

Dev server is permissive (hot-reloads, un-minified CSS, full safelist). Production build does aggressive purging, asset hashing, Vite optimization. Site is broken on Netlify but works locally on `npm run dev`.

**Avoid: Always run `npm run build && npm run preview` before every push.** This is the single most useful habit. The preview server runs the production bundle and surfaces 90% of these issues. Treat dev as a draft tool. Treat preview as the truth.

### 9. Lighthouse Performance fails because of render-blocking resources
**Severity:** MEDIUM-HIGH | **Phase:** polish

Lighthouse Performance hits 78. Audit flags "Eliminate render-blocking resources" pointing at Google Fonts stylesheet. LCP is 3.2s on simulated mobile.

**Avoid:** Self-host fonts (Pitfall 3) and `<link rel="preload" as="font" type="font/woff2" crossorigin>` only critical weights. Astro inlines small CSS automatically. Any `<script>` should be in an `.astro` component (Astro defers scripts by default) or have `is:inline defer`.

### 10. Astro Content Collections schema mismatch
**Severity:** MEDIUM | **Phase:** page build

Frontmatter field is misspelled (`publishedAt` vs `publishDate`) or required field missing. Build fails with Zod error wall, or page renders `undefined` where a date should be.

**Avoid:** Define schema first, content second. Use `z.string()`, `z.date()`, `z.array(z.string()).optional()`. Mark optional explicit with `.optional()` or `.default(...)`. When build fails with Zod error, read the file path and field name. Fix is almost always "add the missing field to that one markdown file's frontmatter." Use `getCollection('beans')` not `Astro.glob()` (deprecated for content).

**Note:** Astro 5 changed location to `src/content.config.ts` and added the Content Layer API. Verify against current docs.

### 11. Astro routing surprises (case-sensitive on Netlify)
**Severity:** MEDIUM | **Phase:** page build

File named `Menu.astro` (capital M). Route becomes `/Menu`, not `/menu`, and links 404 on case-sensitive Netlify Linux. Or layout placed at `src/pages/_Layout.astro` and gets exposed as a URL.

**Avoid:** Use lowercase, hyphenated filenames for all pages: `menu.astro`, `our-beans.astro`, `visit.astro`. Layouts in `src/layouts/`, components in `src/components/`. Test every nav link by clicking through after `npm run preview`.

### 12. Layouts misused (re-importing global CSS, prop drilling, fighting `<slot />`)
**Severity:** MEDIUM | **Phase:** shell

Beginner imports global CSS in every page instead of in a shared layout. Or doesn't use `<slot />` and copy-pastes nav and footer into every page.

**Avoid:** Create exactly one `src/layouts/BaseLayout.astro` for the whole site. Import global CSS exactly once, in `BaseLayout.astro`. Pass page-specific data (title, description, OG image) as props. Every page wraps content in `<BaseLayout title="...">...</BaseLayout>`.

### 13. Mobile menu missing (nav links hidden on mobile, no replacement)
**Severity:** MEDIUM-HIGH | **Phase:** page build

Prototype's mobile breakpoint hides `.nav-links` (`display: none` at < 880px). Menu, Story, Visit links gone with no hamburger replacement. On mobile, users can't navigate.

**Avoid:** Build a mobile menu before declaring nav done. Simplest option: disclosure pattern (`<details>`/`<summary>`), hamburger button + expanded vertical nav, no JS required. Or vanilla JS toggle (~10 lines). Either way: keyboard-accessible (Enter/Space toggles, Escape closes, focus returns). Add `aria-expanded`, `aria-controls`.

### 14. Missing `lang`, semantic HTML, or alt text (Accessibility audit fails)
**Severity:** MEDIUM-HIGH | **Phase:** page build / polish

Lighthouse Accessibility fails on missing alt, useless alt ("image"), `<div>` for clickables, heading skips, multiple `<h1>` per page.

**Avoid:** During the port, preserve every semantic element from the prototype (it does most of this right). Each page has exactly one `<h1>`. Every image has either meaningful `alt` or `alt=""` + `aria-hidden="true"`. CSS cup illustration stays `aria-hidden="true"`. Run `axe DevTools` on every page during polish.

### 15. Force pushing or losing local work (Git mistakes)
**Severity:** HIGH | **Phase:** all phases

Common beginner Git losses: `git reset --hard`, `git push --force` to main, `git checkout .`, deleting unmerged branches.

**Avoid:** Treat `--hard`, `--force`, `-D`, and `checkout .` as red-flag commands. Use `git stash` instead of `git reset --hard` when in doubt. Never `--force` push to `main`. Memorize one recovery command: `git reflog`. For this project: only one branch (`main`), commit after each working feature, push to GitHub same day. Don't squash, don't rebase, don't amend pushed commits.

## Technical debt patterns

| Shortcut | Long-term cost | When acceptable |
|----------|----------------|-----------------|
| Inline `<style>` block in an Astro page instead of Tailwind utilities | Defeats the rebuild's whole point; mixed style sources confuse readers | Never. Hard rule. The hero cup illustration is the one defensible exception. |
| Hardcoding the same magic colors instead of theme tokens | Changing palette later means find-and-replace across 8 files | Never. Define tokens in global CSS via `@theme` once. |
| Arbitrary values everywhere (`bg-[#b86b3a]`) instead of named tokens | Rebuild looks like the prototype with extra steps | Only for true one-offs. If the same arbitrary value appears twice, promote it. |
| Skipping favicon, OG image, meta tags "for now" | Site looks unfinished in tabs and link previews; SEO drops | Never ship without. Add stubs in shell phase. |
| Copying Unsplash images without attribution | Bad signal in a portfolio | Never. Add attribution in the gallery and README. |
| Skipping `npm run build` checks before each push | Surfaces production bugs only on the deployed URL | Never. Make it muscle memory. |
| Hardcoding menu data inside `menu.astro` instead of a content collection | Less impressive in case study | Acceptable for first cut, promote in polish. |

## Integration gotchas

| Integration | Common mistake | Correct approach |
|-------------|----------------|------------------|
| Google Fonts | Loading Fraunces + Inter via `<link>` with all weights (250KB) | Self-host with `@fontsource-variable/*`. Preload above-the-fold weights only. |
| Unsplash images | Hotlinking with no width/height, no attribution | Download to `src/assets/`, use `<Image>`, add attribution. |
| Google Maps "Get directions" | Linking to `?q=...` (returns search) | `https://www.google.com/maps/dir/?api=1&destination=42+Mahogany+Street,+Poblacion,+Makati`. Opens directions mode. |
| `tel:` links | Adding spaces or special chars | `tel:+6328123456` (international format, digits only). Display formatted version in visible text. |
| Netlify auto-deploy | Pushing to non-`main` branch | Confirm production branch in Netlify dashboard. |
| Sitemap | Hand-writing `sitemap.xml` | Use `@astrojs/sitemap`: `npx astro add sitemap`, set `site:` in `astro.config.mjs`. |
| `robots.txt` | Copying `Disallow: /` from a tutorial | `User-agent: *\nAllow: /\nSitemap: https://yoursite.netlify.app/sitemap-index.xml`. |
| Open Graph image | Pointing `og:image` at a relative URL | Absolute URL: `https://yoursite.netlify.app/og.png`. ~1200x630, hosted publicly. |
| Vercel free tier | Deploying SSR build by accident | Confirm `output: 'static'` (Astro default) in `astro.config.mjs`. |

## Performance traps

| Trap | Prevention |
|------|------------|
| Loading all font weights "just in case" | Preload only weights used above the fold |
| Hero image not optimized | `<Image>` with `format="avif"` or `webp`. `loading="eager"` `fetchpriority="high"` |
| Render-blocking third-party scripts | Self-host fonts. Load analytics with `defer` or via privacy-friendly providers |
| Layout shift from web fonts | Self-host with `size-adjust` font metrics, or `font-display: optional` |
| Layout shift from images | Always set `width` + `height` (or use `<Image>`) |
| Excessive DOM from CSS-heavy markup | Prototype's hero cup is fine but watch the gallery if you stack 50 thumbnails |

## Security mistakes (small surface for static site)

| Mistake | Prevention |
|---------|------------|
| Committing `.env` with any API key | `.env` in `.gitignore`. Don't commit. |
| Hardcoding email/phone in markup | `mailto:` and `tel:` are acceptable for a brand site (fictional anyway). |
| External script tags from untrusted sources | Don't add third-party scripts unless necessary. |
| Form submissions without CSRF/spam protection | PROJECT.md says skip real submission, or use Netlify Forms with built-in honeypot. |
| Missing security headers | Add `_headers` (Netlify) with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. |

## UX pitfalls

| Pitfall | Better approach |
|---------|-----------------|
| Tap targets < 44x44px on mobile | Tailwind: `py-3 px-5` minimum at mobile sizes. Verify on phone width. |
| "Get directions" button that does nothing | Wire up the Maps URL on day one. Don't ship `href="#"` placeholders. |
| Hover-only navigation cues | Hover + persistent affordance (underline, border, contrast). |
| Tiny body text on mobile | 16px minimum at mobile. |
| Long line lengths on desktop | Cap at 65-75 characters (`max-w-prose` or `max-w-[65ch]`). |
| Auto-playing animations on prefers-reduced-motion users | Wrap steam in `motion-safe:` Tailwind variant. |
| Footer links that go nowhere (`href="#"`) | Real placeholder URLs, or remove the links. |
| Missing 404 page | Create `src/pages/404.astro` with the same layout and a "back to home" link. |

## "Looks done but isn't" checklist (run at end of each phase)

- [ ] Each page: per-page `<title>` and `<meta description>` (not a global default).
- [ ] Each page: unique OG tags. Test with https://www.opengraph.xyz/.
- [ ] Hero illustration: `aria-hidden="true"` since decorative.
- [ ] Buttons: `<a>` for navigation, `<button>` for actions. "Get directions" is a link.
- [ ] Images: every `<img>` or `<Image>` has `alt`. Decorative: `alt=""`.
- [ ] Mobile menu: tested at 375px width with both touch and keyboard.
- [ ] Focus states: tab through every page, every interactive element has a visible ring or outline.
- [ ] Color contrast: axe DevTools or Lighthouse. No AA failures.
- [ ] Footer links: none point to `href="#"`.
- [ ] 404 page: exists, looks like the rest of the site, has a way back.
- [ ] Robots.txt: allows crawling, points at sitemap.
- [ ] Sitemap: generated at build, lists all real pages.
- [ ] Favicon: replaces the default Astro one.
- [ ] README: site description, live URL, tech stack, screenshots, what was learned.
- [ ] Lighthouse: all four categories >= 90 on the deployed URL (not localhost). Mobile + desktop.
- [ ] Cross-browser: current Chrome, Safari, Firefox on macOS minimum.

## Recovery strategies

| Pitfall | Recovery steps |
|---------|----------------|
| `node_modules` committed | Early: `git rm -r --cached node_modules`, add to `.gitignore`, recommit. Pushed and shared: rewrite history with `git filter-repo`, force-push (only safe if you're the only contributor). |
| Force-pushed over good commits on main | `git reflog` immediately, find the lost commit SHA, `git checkout <sha>`, create a recovery branch, cherry-pick or merge. Reflog only goes back ~30 days, only on the local machine. |
| Tailwind classes purged in production | Find the dynamic class string, refactor to a static string or lookup map. Re-build, re-deploy. |
| Lighthouse Performance < 90 on deploy | Run Lighthouse with "Diagnostics" panel. Address in order: render-blocking resources, LCP image, CLS sources, unused CSS. |
| Site broken on Netlify but working locally | Reproduce with `npm run build && npm run preview` locally. Read the build log. |
| Content Collections Zod errors blocking build | Read the error: it points at file and field. Fix the frontmatter or relax the schema. |

## Pitfall-to-phase mapping

| Pitfall | Prevention phase | Verification |
|---------|------------------|--------------|
| 1. Tailwind v3 vs v4 | Setup | `astro add tailwind` succeeds, global CSS has `@import "tailwindcss";` |
| 2. Tailwind classes purged | Setup, Page Build | `npm run build && npm run preview` after each major component |
| 3. Web font FOUT/FOIT | Shell, Polish | Self-host fonts before page-build. Lighthouse LCP < 2.5s on deploy |
| 4. Hover-only interactions | Page Build | Manual test on phone or DevTools touch emulation |
| 5. Color contrast | Polish | axe DevTools or Lighthouse Accessibility passes contrast checks |
| 6. CLS from images | Page Build, Polish | Use `<Image>` everywhere; Lighthouse CLS < 0.1 |
| 7. node_modules / .env in Git | Setup | `.gitignore` correct, repo size < 5MB |
| 8. Works in dev, breaks in prod | All phases | Habit: `npm run build && npm run preview` before every push |
| 9. Render-blocking resources | Polish | Lighthouse shows no render-blocking warnings |
| 10. Content Collections Zod | Page Build | Build succeeds; every page using `getCollection` renders |
| 11. Astro routing surprises | Page Build | All pages lowercase, hyphenated; tested on `npm run preview` |
| 12. Layouts misused | Shell | Exactly one `BaseLayout.astro`, global CSS imported once |
| 13. Mobile menu missing | Page Build | Tested at 375px width with touch and keyboard |
| 14. Accessibility | Page Build, Polish | Lighthouse Accessibility >= 95; axe DevTools clean |
| 15. Git mistakes | All phases | Commit early, push same day, never force-push to main |

## Sources

- Astro official docs: https://docs.astro.build/
- Tailwind v4 docs: https://tailwindcss.com/docs (v4 setup, theme directive, CSS-first config)
- Web.dev Core Web Vitals: https://web.dev/vitals/ (LCP, CLS, INP thresholds)
- WCAG 2.1 AA contrast: https://webaim.org/articles/contrast/
- Netlify static deploy: https://docs.netlify.com/configure-builds/overview/
- Vercel Astro deploy: https://vercel.com/docs/frameworks/astro
- Existing prototype: `/Users/chanjalme/sites/coffee-shop/index.html` and `/Users/chanjalme/sites/coffee-shop/styles.css`
- PROJECT.md

**Confidence:**
- HIGH: Git hygiene (Pitfalls 7, 15), CLS/LCP fundamentals (3, 6, 9), accessibility (4, 5, 13, 14), routing (11), layouts (12), purging behavior (2).
- MEDIUM: exact Tailwind v4 + Astro integration syntax (Pitfall 1), Astro Fonts API surface (Pitfall 3, 10). Verify at setup-phase kickoff.

---
*Pitfalls research for: Astro + Tailwind portfolio-grade brand site, beginner builder*
*Researched: 2026-05-02*
