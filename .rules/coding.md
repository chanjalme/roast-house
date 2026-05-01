# Coding Rules

Conventions specific to Roast House. Adjust as the project teaches us.

## Astro
- One page = one file in `src/pages/`. Use kebab-case file names.
- Shared chrome (header, footer, meta) lives in a single `Layout.astro`. Pages opt into it.
- Components live in `src/components/` and are PascalCase. No global side effects.
- Repeated/structured content (menu items, story blocks) goes in Astro Content Collections under `src/content/`. One-off prose can live inline in the page.
- Frontmatter (`---` block) is for component logic. Prefer it over `<script>` tags.

## Tailwind
- Tailwind utilities are the styling system. No `styles.css`. No CSS-in-JS. No CSS Modules.
- Custom theme tokens (warm earthy palette, font stacks) go in `tailwind.config.cjs` `theme.extend`. Never override defaults wholesale.
- Long utility chains: extract to a component prop or an `@apply` rule in a colocated CSS file only when the chain is reused 3+ times. Don't preemptively extract.
- Use Tailwind's responsive prefixes (`sm: md: lg:`). Mobile-first.
- Use the Tailwind Typography plugin only if a page has long-form copy.

## HTML / a11y
- Always semantic HTML first. `<button>` for actions, `<a>` for navigation, `<nav>` / `<main>` / `<section>` / `<article>` where they apply.
- Every interactive element must be reachable and visible on keyboard focus.
- Every image has `alt`. Decorative images use `alt=""` and `aria-hidden="true"`.
- Color contrast must meet WCAG AA. Verify with the browser dev tools, not by eye.

## Performance
- Lazy-load images below the fold via Astro's `<Image>` component.
- Don't ship a JS bundle unless a page needs it. Astro is static by default. Keep it that way.
- Fonts load via Google Fonts CSS or local `@font-face`. Pick one strategy, document it, stick to it.

## Files we don't write
- No README in `node_modules/`.
- No markdown explainers scattered in `src/`.
- No inline comments that just restate code.
- No emojis in code or commits unless the user explicitly asked.
