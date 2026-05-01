# Architecture Research

**Domain:** Small Astro + Tailwind multi-page brand marketing site, beginner builder.
**Researched:** 2026-05-02
**Confidence:** HIGH on Astro file conventions and component model (stable since Astro 2.x). MEDIUM on Tailwind v4 Vite-plugin specifics. HIGH on Roast House content shape (taken directly from the prototype).

## System overview

The site is a static multi-page application. Astro renders every page to plain HTML at build time, ships zero JavaScript by default, and Tailwind compiles a single CSS file scoped to whatever utility classes appear in source. No server, no database, no client framework runtime.

```
┌─────────────────────────────────────────────────────────────┐
│                       Build Time (Astro)                     │
├─────────────────────────────────────────────────────────────┤
│  src/pages/*.astro   src/content/menu/*.md   src/assets/*    │
│        │                     │                     │         │
│        ▼                     ▼                     ▼         │
│   ┌────────────────────────────────────────────────────┐     │
│   │  Astro compiler  +  Vite  +  Tailwind v4 plugin    │     │
│   │   (renders pages, optimizes images, emits CSS)     │     │
│   └────────────────────────────────────────────────────┘     │
│                          │                                   │
│                          ▼                                   │
├─────────────────────────────────────────────────────────────┤
│                     dist/ (static output)                    │
│  index.html  menu/index.html  story/index.html  ...          │
│  _astro/[hash].css   _astro/[hash].webp   sitemap-index.xml  │
├─────────────────────────────────────────────────────────────┤
│                  Hosting (Netlify or Vercel)                 │
│             CDN serves static files. Done.                   │
└─────────────────────────────────────────────────────────────┘
```

## Component responsibilities

| Component | Responsibility | Notes |
|-----------|----------------|-------|
| `BaseLayout.astro` | HTML shell. `<html>`, `<head>`, font preload, global CSS import, SEO meta, `<Header>`, `<slot>`, `<Footer>`. Every page wraps in this. | Single shared layout. Props: `title`, `description`, `ogImage`. |
| `Header.astro` | Top nav: brand mark, links, "Find us" CTA. | Static markup. Active link via `Astro.url.pathname`. |
| `Footer.astro` | Site footer: brand, copyright, social links. | Static markup. |
| `SEO.astro` (optional, inside BaseLayout) | Centralizes title, meta description, OG tags, canonical. | Worth its own file once meta logic grows past 5 lines. |
| `Hero.astro` | Reusable hero block (title, lede, two CTAs, art slot). | Used on Home; possibly on Story. |
| `MenuItem.astro` | One menu card: image, name, description, price. | Props: collection entry. |
| `SectionHead.astro` | Kicker + h2 + lede pattern that repeats everywhere. | Props: `kicker`, `title`, `lede`. |
| `Cup.astro` | Hand-drawn cup motif from prototype. Decorative. | Pure markup + Tailwind classes. `aria-hidden="true"`. |
| `StatGrid.astro` | "11 years / 34 farms / 1.2M cups" block. | Accepts `[{ value, label }]` array. |
| `Gallery.astro` | Image grid for Visit or Story. 3 to 6 photos. | Uses Astro `<Image />` per photo. |
| `QuoteBlock.astro` | Pull-quote pattern. | Props: `quote`, `attribution`. |
| `VisitCard.astro` | Address + Hours + Contact card. | Used on Visit page. |

Page-specific markup (no component, lives in the page file):
- `index.astro` (Home): hero, strip, featured menu (3 items), story teaser, quote, visit teaser.
- `menu.astro`: full menu, grouped by category.
- `story.astro`: long-form narrative, stat grid, optional gallery.
- `visit.astro`: visit card, map link, optional gallery.
- `beans.astro` or `journal.astro`: depth page.

**Rule of thumb:** if markup appears on 2+ pages, it becomes a component. If it lives on one page, it stays inline. Keeps component count low (the builder is a beginner).

## Project structure

```
coffee-shop/
├── astro.config.mjs              # integrations, site URL, image config
├── package.json
├── tsconfig.json                 # extends "astro/tsconfigs/strict"
├── .gitignore                    # node_modules, dist, .astro, .env
├── README.md                     # case study + how-to-run
│
├── public/                       # served as-is, no processing
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── robots.txt                # hand-written, points to sitemap
│   ├── og-default.jpg            # 1200x630 fallback OG image
│   └── images/                   # only files that need stable, unhashed URLs
│
└── src/
    ├── pages/                    # one file = one URL route
    │   ├── index.astro           # /
    │   ├── menu.astro            # /menu
    │   ├── story.astro           # /story
    │   ├── visit.astro           # /visit
    │   ├── beans.astro           # /beans   (or journal/index.astro)
    │   └── 404.astro             # /404
    │
    ├── layouts/
    │   └── BaseLayout.astro      # html, head, header, footer, slot
    │
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   ├── SEO.astro             # head meta tags
    │   ├── Hero.astro
    │   ├── SectionHead.astro
    │   ├── MenuItem.astro
    │   ├── StatGrid.astro
    │   ├── QuoteBlock.astro
    │   ├── VisitCard.astro
    │   ├── Gallery.astro
    │   └── Cup.astro             # brand motif
    │
    ├── content/                  # Astro content collections
    │   ├── config.ts             # zod schemas
    │   └── menu/
    │       ├── house-espresso.md
    │       ├── cortado.md
    │       ├── single-origin-pour-over.md
    │       └── almond-croissant.md
    │
    ├── data/                     # plain TS modules (not markdown)
    │   ├── nav.ts                # nav links array
    │   ├── hours.ts              # weekday/weekend hours
    │   └── site.ts               # site name, tagline, contact, socials
    │
    ├── assets/                   # images processed by Astro <Image />
    │   ├── menu/
    │   │   └── house-espresso.jpg
    │   ├── shop/
    │   │   └── interior-1.jpg
    │   └── og/
    │       └── home.jpg
    │
    └── styles/
        └── global.css            # Tailwind v4 entry: @import "tailwindcss";
                                  # + @theme { ... } custom tokens
                                  # + base layer rules
```

### Structure rationale

- **`src/pages/`:** Astro file-based routing. Five pages, five files. Nested folders only if Journal becomes a multi-post section (`src/pages/journal/index.astro` lists, `journal/[slug].astro` renders).
- **`src/layouts/`:** Exactly one `BaseLayout.astro`. Resist `MenuLayout`, `StoryLayout` etc. on a 5-page site.
- **`src/components/`:** Flat folder. With ~10 components, subfolders add friction. Subfolders make sense at 30+.
- **`src/content/menu/`:** Markdown-per-item with frontmatter. Defined as a content collection so the builder gets type safety and validation.
- **`src/data/`:** Plain TS modules for things that are obviously config: `nav.ts`, `hours.ts`, `site.ts`.
- **`src/assets/`:** Images Astro should optimize. Imported in `.astro` files via `import img from '../assets/...'`.
- **`public/`:** Only files that need a known unhashed URL: `favicon`, `robots.txt`, default OG image, manifest icons.
- **`src/styles/global.css`:** Single global CSS entry. Tailwind v4 uses `@import "tailwindcss";` plus `@theme { ... }` for custom tokens. No `tailwind.config.js` needed in v4.

## Content strategy

### Decision: content collection for the menu only. Plain TS in `src/data/` for everything else. No MDX.

**Why content collections for the menu:** 4 to 12 items, each with the same shape (name, description, price, category, image, optional `featured`). That shape repeats. Collections give a Zod schema (build fails with file + field name on a missing price), typed access via `getCollection('menu')`, one markdown file per item, and easy filtering for the Home featured strip.

**Why plain TS for everything else:** Hours, nav links, contact info, social links: 3–6 lines of structured data each. Markdown is overkill. A `.ts` file with `export const hours = [...]` is faster to write, faster to read, trivially typed.

The Story page copy is two paragraphs. It can live directly in `story.astro` as JSX-style markup. Putting it in markdown adds a layer with no benefit unless the builder wants a markdown editor experience.

**Why no MDX:** MDX shines when long-form content embeds components. This site has no such need. Plain `.md` is enough.

### Menu collection schema

`src/content.config.ts`:
```typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const menu = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/menu' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    description: z.string(),
    price: z.number(),
    currency: z.string().default('PHP'),
    category: z.enum(['espresso', 'milk', 'pour-over', 'pastry']),
    image: image().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { menu };
```

`src/content/menu/cortado.md`:
```md
---
name: Cortado
description: Equal parts espresso and steamed milk. Velvety, balanced, and quietly satisfying.
price: 160
category: milk
image: ../../assets/menu/cortado.jpg
featured: true
order: 2
---
```

### Where copy lives

| Content type | Lives in | Format |
|--------------|----------|--------|
| Menu items (repeating, structured) | `src/content/menu/*.md` | Markdown frontmatter, content collection |
| Site name, tagline, contact, social | `src/data/site.ts` | TS export |
| Nav links | `src/data/nav.ts` | TS export |
| Hours | `src/data/hours.ts` | TS export |
| Page-specific prose (Home hero, Story body, Visit copy) | Inline in the page `.astro` file | JSX-style markup |
| Strip items, stats, quote | Inline in the page `.astro` file | JSX-style markup |
| Page meta (title, description, OG image) | Frontmatter at top of each `.astro` file, passed to BaseLayout as props | TS object |

## Architectural patterns

### Pattern 1: One layout, props-driven SEO

A single `BaseLayout.astro` accepts `title`, `description`, optional `ogImage`. Every page imports it and passes meta. The layout renders `<head>` once with all SEO tags filled in.

```astro
---
// src/layouts/BaseLayout.astro
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
}
const { title, description, ogImage = '/og-default.jpg' } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site).toString();
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} · Roast House</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={new URL(ogImage, Astro.site).toString()} />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  </head>
  <body class="bg-bg text-text font-sans antialiased">
    <Header />
    <main><slot /></main>
    <Footer />
  </body>
</html>
```

### Pattern 2: Tailwind v4 theme tokens in CSS (no JS config)

Tailwind v4 moved theme configuration into CSS via the `@theme` directive. Brand palette and type pairing are declared once in `global.css`. No `tailwind.config.js`.

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  --font-serif: "Fraunces Variable", Georgia, serif;
  --font-sans: "Inter Variable", system-ui, sans-serif;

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

  --radius-card: 1.25rem;
}

@layer base {
  html { scroll-behavior: smooth; }
  body { font-family: var(--font-sans); }
  h1, h2, h3 { font-family: var(--font-serif); font-weight: 600; }
}
```

Tokens used as utilities: `text-text`, `bg-bg`, `font-serif`, `text-copper`. Token names are project-specific.

### Pattern 3: Content collection for repeating data, plain TS for tiny data

Already covered above. Rule: structured-and-repeating goes to a collection; structured-and-tiny stays in `src/data/*.ts`.

### Pattern 4: Astro `<Image />` for content images, `public/` only for unhashed-URL files

```astro
---
// src/components/MenuItem.astro
import { Image } from 'astro:assets';
import type { CollectionEntry } from 'astro:content';

interface Props { entry: CollectionEntry<'menu'>; }
const { entry } = Astro.props;
---
<article class="rounded-card bg-paper overflow-hidden">
  {entry.data.image && (
    <Image
      src={entry.data.image}
      alt={entry.data.name}
      width={600}
      height={400}
      class="w-full h-48 object-cover"
    />
  )}
  <div class="p-6">
    <h3 class="text-2xl font-serif">{entry.data.name}</h3>
    <p class="text-text-muted mt-2">{entry.data.description}</p>
    <p class="text-copper mt-4 font-medium">
      ₱{entry.data.price} · {entry.data.category}
    </p>
  </div>
</article>
```

### Pattern 5: Sitemap and OG via official integrations

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://roasthouse.netlify.app',
  integrations: [sitemap()],
  vite: { plugins: [/* @tailwindcss/vite */] },
});
```

`public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://roasthouse.netlify.app/sitemap-index.xml
```

## Data flow

```
src/content/menu/*.md        src/data/*.ts        src/pages/*.astro
        │                           │                     │
        │ getCollection('menu')     │ import { hours }    │
        │                           │                     │
        └───────────────┬───────────┴─────────────────────┘
                        ▼
                ┌──────────────────┐
                │  Page component  │
                │  (Astro renders) │
                └────────┬─────────┘
                         ▼
                  Static HTML (dist/)
                         ▼
                    CDN serves
                         ▼
                    Browser
```

### State management

There is none. No client JS state. If a future feature needs interactivity (mobile nav toggle, gallery lightbox), use a small inline `<script>` in the component or a single Astro Island. State stays local to the island.

### Key data flows

1. **Menu rendering:** `getCollection('menu')` reads markdown frontmatter at build, returns typed entries. Page sorts by `order`, `MenuItem.astro` renders each. Same data feeds the home featured strip (filtered by `featured: true`) and the menu page.
2. **Site-wide info:** `src/data/site.ts` exports `siteName`, `tagline`, `contact`, `social`. Imported by `Header`, `Footer`, `BaseLayout` (default OG description), and `visit.astro`. Single source of truth.
3. **SEO meta:** Page passes `title` and `description` props to `BaseLayout`. Layout merges with site-wide defaults and renders `<head>`. All rendered once at build.

## Build order (maps to roadmap phases)

The order ships a working, deployable site at every step.

### Phase A: Scaffold (1 sitting)
1. `npm create astro@latest .`. Empty/minimal template, TypeScript strict, install deps.
2. Install Tailwind v4 (`@tailwindcss/vite`). Import `tailwindcss` in `src/styles/global.css`. Wire `global.css` into a placeholder `BaseLayout.astro`.
3. Create `src/pages/index.astro` with `<h1>Roast House</h1>` wrapped in `BaseLayout`.
4. `npm run dev`, verify Tailwind utility works (`class="text-4xl font-bold"`).
5. Commit: "scaffold Astro + Tailwind".

**Deliverable:** Empty homepage on `localhost:4321` with one Tailwind-styled heading.

### Phase B: Layout shell + design tokens (1 sitting)
1. In `global.css`, declare the brand `@theme`: Fraunces, Inter, palette ported from prototype's `styles.css`.
2. Wire fonts in `BaseLayout` (Fontsource imports).
3. Build `Header.astro` and `Footer.astro` with real markup, real nav links (4 entries), brand mark, footer copy.
4. Build `SectionHead.astro`.
5. `BaseLayout` includes `<Header /><main><slot /></main><Footer />` + global SEO defaults.

**Deliverable:** Every page automatically has header, footer, global styling. Homepage looks like a real brand site even with empty body.

### Phase C: Home page port (1–2 sittings)
1. Port prototype's home sections into `index.astro`: hero, strip, featured menu (3 cards, hardcoded for now), story teaser, quote, visit teaser.
2. Build `Hero.astro`, `Cup.astro`, `QuoteBlock.astro`, `StatGrid.astro` as needed.
3. Replace prototype class names with Tailwind utilities. Match the prototype visually at 320px, 768px, 1024px.
4. Test keyboard focus on every link/button. Fix focus rings with `focus-visible:` variant.

**Deliverable:** Home page visually matches the prototype, fully responsive, accessible.

### Phase D: Menu page + content collection (1 sitting)
1. Create `src/content.config.ts` with the menu schema.
2. Add 4–8 menu items as markdown files in `src/content/menu/`.
3. Build `MenuItem.astro` (accepts a collection entry).
4. Build `src/pages/menu.astro`: fetch all items, group by category, render.
5. Update home featured strip to also pull from the collection (`featured: true`).

**Deliverable:** Menu page lists all items. Home featured strip pulls from the same source.

### Phase E: Story, Visit, depth page (2 sittings)
1. Story page: prose port from prototype, `StatGrid`, optional gallery.
2. Visit page: `VisitCard.astro` (address, hours, contact), Google Maps link to Poblacion address, gallery.
3. Depth page: pick Beans (product detail per category) or Journal (3 short markdown posts with `journal/[slug].astro` dynamic route).
4. Use Astro `<Image />` for all photos. Source from Unsplash, attribute in alt text or a captions block.

**Deliverable:** All five pages live, all linked from header.

### Phase F: SEO, performance, deploy (1 sitting)
1. Add `@astrojs/sitemap` to `astro.config.mjs`. Set `site:` to live URL.
2. Write `public/robots.txt`. Generate or design `public/og-default.jpg` (1200x630).
3. Confirm per-page `title` and `description` props on all 5 pages.
4. Run Lighthouse locally; fix any sub-90 scores (image sizes, font-display, color contrast).
5. Push to GitHub, connect to Netlify or Vercel, verify auto-deploy.
6. Re-run Lighthouse on the live URL.

**Deliverable:** Live site at a public URL, Lighthouse 90+ across all four categories.

### Phase G: README + polish (1 sitting)
1. README doubles as a case study: what was built, what was learned, screenshots, live URL, Lighthouse scores.
2. Polish pass: rough edges, missing focus states, mobile spacing.
3. Final commit, final deploy.

**Deliverable:** Portfolio-ready repo and site.

## Scaling considerations

A 5-page brand site does not need to scale. The "scaling" axis here is content volume, not traffic.

| Scale | Adjustments |
|-------|-------------|
| Current (5 pages, ~10 menu items, ~10 photos) | Architecture above is correct. No changes. |
| Modest growth (20+ menu items, 5+ journal posts) | Content collections scale to hundreds of entries. Add a `posts` collection alongside `menu` if Journal grows. |
| Larger (50+ pages, multi-author journal, multi-language) | Out of scope. Would warrant pagination, possibly i18n routing, possibly a real CMS. |

Pinch points:
1. Menu collection might want a `categoryOrder` mechanism so categories sort fixed (espresso first, milk second, pastry last). Hardcode in the page component for now.
2. If photos exceed ~20 originals, organize `src/assets/` into deeper subfolders (`menu/`, `shop/`, `journal/2026/`).

## Anti-patterns

### 1. Inventing layouts for every page
**Don't:** Create `MenuLayout`, `StoryLayout`, `VisitLayout` each wrapping `BaseLayout`. On a 5-page site, layouts diverge faster than they share. **Do:** One `BaseLayout`. Page-specific intro markup lives at the top of the page file.

### 2. Putting all images in `public/`
**Don't:** Drop everything into `public/images/`. Skips Astro optimization. **Do:** `src/assets/` for everything Astro should optimize. `public/` only for `favicon`, `robots.txt`, default OG, manifest icons.

### 3. Tailwind v3 setup on a v4 project
**Don't:** Follow a 2024 tutorial that runs `npx astro add tailwind` and creates a `tailwind.config.js`. Mixing v3 and v4 paths causes confusing errors. **Do:** Follow the official guide on `tailwindcss.com/docs/installation/framework-guides/astro` at scaffold time. If a tutorial mentions `@astrojs/tailwind`, it's the v3-era path; ignore it.

### 4. MDX everywhere
**Don't:** Reach for MDX because "it's content with components". **Do:** Plain `.md` for menu items. Inline JSX-style markup in `.astro` pages for hero copy, story prose, quotes. Add MDX only if a future page genuinely needs to embed components in long-form content.

### 5. Treating components as "anything reusable in theory"
**Don't:** Extract every `<button>` into `<Button />`, every heading into `<Heading />`. Component folder explodes. **Do:** Componentize only what's used on 2+ pages with substantive shared markup (Hero, MenuItem, Header, Footer, SectionHead, QuoteBlock).

### 6. Forgetting canonical URLs on multi-page sites
**Don't:** Skip canonical tags. Hosting platforms add multiple URLs (preview deploys, alternate domains); without canonical, search engines pick one for you. **Do:** `BaseLayout` builds canonical from `Astro.site` and `Astro.url.pathname`.

## Integration points

| Service | Pattern | Notes |
|---------|---------|-------|
| Self-hosted fonts (Fraunces, Inter via Fontsource) | npm install + import in `global.css` | Replaces prototype's Google Fonts CDN link. |
| Google Maps (directions link) | Plain `https://maps.google.com/?q=...` URL on "Get directions" button | No SDK, no embed for v1. |
| Unsplash (photography) | Download images, place in `src/assets/`, attribute per Unsplash license | License does not require attribution but it's good form. |
| Netlify or Vercel (hosting) | Connect GitHub repo, auto-deploy on push to `main` | Build: `npm run build`. Publish dir: `dist/`. No env vars needed. |

| Boundary | Communication |
|----------|---------------|
| Page ↔ BaseLayout | Props + slot |
| Page ↔ Component | Props (one-way), components are dumb |
| Page ↔ Content collection | `getCollection('menu')` async call in frontmatter, build-time only |
| Component ↔ Asset | `import img from '../assets/...'` then `<Image src={img} />` |

## Quality gate

- [x] Components clearly defined with boundaries (12 components listed; "2+ pages = component" rule stated).
- [x] Content storage decision is concrete and reasoned (collections for menu only, plain TS for site config, no MDX).
- [x] Build order maps cleanly to phases (A through G with explicit deliverables).
- [x] Folder layout is real, not abstract.
- [x] Shared vs page-specific split is explicit.

## Sources

- Astro project structure: `https://docs.astro.build/en/basics/project-structure/`
- Astro content collections: `https://docs.astro.build/en/guides/content-collections/`
- Astro Image: `https://docs.astro.build/en/guides/images/`
- Astro sitemap: `https://docs.astro.build/en/guides/integrations-guide/sitemap/`
- Tailwind v4 install for Astro: `https://tailwindcss.com/docs/installation/framework-guides/astro`
- Tailwind v4 `@theme`: `https://tailwindcss.com/docs/theme`
- Existing prototype: `index.html`, `styles.css`
- PROJECT.md

---
*Architecture research for: small Astro + Tailwind multi-page brand marketing site*
*Researched: 2026-05-02*
