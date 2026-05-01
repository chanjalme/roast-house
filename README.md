# Roast House

A multi-page Astro + Tailwind rebuild of a fictional Manila coffee shop website. Portfolio piece + Astro/Tailwind learning project.

**Live URL:** _to be added after first deploy_

## Stack

- [Astro 5](https://astro.build), static site generator, file-based routing, content collections
- [Tailwind CSS 4](https://tailwindcss.com), utility-first styling, CSS-first `@theme` config
- [Fontsource](https://fontsource.org), self-hosted Fraunces + Inter variable fonts
- [Netlify](https://www.netlify.com), hosting, auto-deploy on push to `main`

## Develop locally

```bash
npm install
npm run dev          # localhost:4321
npm run build        # builds to dist/
npm run preview      # preview the production build
```

## Deploy

Pushes to `main` trigger a Netlify auto-deploy. Configuration is in `netlify.toml`.

## Pages

- `/`, Home
- `/menu`, full menu (content collection)
- `/story`, origin narrative + timeline + photo gallery
- `/visit`, address, hours, static map, contact info
- `/journal`, field notes (3 posts, dynamic per-post route)

## Credits

- Photographs from [Unsplash](https://unsplash.com) under the Unsplash License. Per-photo credits at `/menu` and `/story`.
- Built by Christian Jalme.
