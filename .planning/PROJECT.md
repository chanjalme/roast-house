# Roast House

## What This Is

A fictional Manila coffee shop's marketing website, rebuilt from a single static HTML page into a polished multi-page Astro + Tailwind CSS site. It's a learning project for the builder (Christian, beginner web dev) and a portfolio piece aimed at international freelance clients and junior frontend hiring managers.

The shop itself stays fictional. The site quality has to feel real.

## Core Value

A live, deployed Roast House site that demonstrates clean, modern, accessible web design and gives the builder hands-on Astro + Tailwind fluency. Everything else can shift; this cannot.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Multi-page site replaces the single-page prototype: Home, Menu, Story, Visit, plus one extra page (Our Beans or Journal) for depth
- [ ] Built with Astro (content/page routing) and Tailwind CSS (all styling)
- [ ] No `styles.css` and no inline CSS left over from the prototype: every visual is Tailwind utility classes or component-scoped Astro
- [ ] Visual identity stays warm and editorial: Fraunces + Inter type pairing, the existing earthy palette, the hand-drawn cup motif preserved or evolved
- [ ] Responsive across phone (≤ 480px), tablet (~768px), and desktop (≥ 1024px), tested in browser at each width
- [ ] Accessibility pass: keyboard navigation works on every interactive element, focus states visible, color contrast meets WCAG AA, alt text on every image, semantic HTML
- [ ] Working contact-style interactions: "Get directions" opens Google Maps for the fictional Poblacion address, phone and email links use `tel:` and `mailto:`
- [ ] Image gallery on the Visit page or Story page (3–6 photos of the fictional shop, sourced from Unsplash with proper attribution)
- [ ] SEO basics: per-page `<title>` and `<meta description>`, Open Graph image, favicon, sitemap, `robots.txt`
- [ ] Lighthouse score ≥ 90 in all four categories (Performance, Accessibility, Best Practices, SEO) on the deployed site
- [ ] Deployed to a real URL on Netlify or Vercel, with the GitHub repo connected for auto-deploy on push to `main`
- [ ] Public GitHub repo with a clean README that doubles as a mini case study (what was built, what was learned, link to live site)

### Out of Scope

- Real CMS or admin panel — content stays in markdown / Astro content collections, no editor UI
- Real ordering, payments, or reservations — the shop is fictional
- Authentication, user accounts, or any backend — fully static site
- Newsletter signup with a real provider — fake form or skipped
- Internationalization or multi-language — English only
- Custom domain — default Netlify/Vercel subdomain is fine
- Any JS framework beyond Astro components (no React, Vue, Svelte islands unless needed for one specific feature)
- Animation libraries (GSAP, Framer Motion) — basic CSS transitions are enough
- E-commerce, blog comments, search — all unnecessary for a brand site

## Context

- The builder is a beginner with web dev, terminal, and Claude Code. Comfortable with plain HTML/CSS, has built two static landing pages already (Lumen Landing, this Roast House prototype). Wants to learn Astro and Tailwind through this rebuild.
- The existing prototype (`index.html`, `styles.css`) is the visual reference and content reference. The brand voice, color palette, type pairing, and section structure are already decided and working. The rebuild preserves the design DNA, it doesn't redesign from scratch.
- This is the builder's first project to be deployed live to a public URL with a real CI pipeline. Deploy + GitHub workflow is part of the learning, not just an afterthought.
- The fictional content (shop name, address in Poblacion Makati, eleven-year history, ₱120 espresso, etc.) is locked. No new lore needed; flesh out what's already on the prototype.
- The portfolio audience: international freelance clients hiring for design-leaning frontend work, plus junior frontend role hiring managers. Both reward clean code, accessibility, performance, and a writeup that explains decisions.

## Constraints

- **Tech stack**: Astro + Tailwind CSS only. No React, Vue, Svelte islands unless one specific feature can't be done otherwise (must be justified in a Key Decision).
- **Hosting**: Netlify or Vercel free tier. No paid services.
- **Budget**: Zero dollars. Free tools, free fonts, free hosting, free image sources.
- **Timeline**: No external deadline. The builder paces it. Sessions are short and broken up; the workflow has to survive context resets, which is why GSD + governance is in use.
- **Skill level**: Builder is a beginner. Plans must be small, atomic, and verifiable in a browser at each step. Tasks that say "set up Astro" must include the actual commands.
- **Browsers**: Last two major versions of Chrome, Safari, Firefox, Edge. No IE, no legacy.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Astro over Next.js or plain HTML | Closest to existing HTML/CSS knowledge, multi-page out of the box, no React required, fastest to deploy | — Pending |
| Tailwind over plain CSS or CSS-in-JS | Builds on existing CSS knowledge, in-demand styling skill, fast to iterate, removes the bespoke `styles.css` | — Pending |
| Multi-page over single-page | Better portfolio surface area, exercises Astro's page routing, room for real content depth | — Pending |
| Keep the shop fictional | Builder chose "fictional portfolio" framing in setup. Avoids needing real photos, real menu, real licensing | — Pending |
| Preserve existing visual identity (Fraunces + Inter, palette, cup motif) | Prototype already has a coherent brand. Rebuild ports the design, doesn't redesign | — Pending |
| Deploy to Netlify or Vercel free tier | Standard for static sites, free, GitHub-integrated, no infra to manage | — Pending |
| Audience: freelance clients + junior frontend hiring managers | Both reward clean code, accessibility, performance, and a written case study. One build can serve both | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-01 after initialization*
