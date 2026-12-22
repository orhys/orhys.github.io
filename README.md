# orhys-portfolio-2

Orhys Brown's portfolio, dead simple: the illustration, pinned and centred on black; scrolling brings up a panel that slides over it while the figure drifts up slowly behind (parallax). The panel's top strip peeks above the fold with two jump links, About and Selected works, plus a hand-drawn "swipe up" arrow (drawn with the v1 portfolio's sketch pen, `src/lib/sketch.ts`). The two sections are stacked; the link row sticks under the navbar and its underline follows the section being read (`src/components/SectionNav.tsx`). All under a Material UI navbar (mobile first: a menu button opens a drawer with Résumé, LinkedIn, GitHub and Email; from 600px the links sit in the bar). It fades up on load. The handwritten greeting (`public/handwriting/hey-im-orhys.svg`, traced from a photo by `scripts/trace-handwriting.py`) is kept for later. Experience, stack and contact are still in `src/content/site.ts` but not on the page for now. Next.js (App Router, TypeScript, Tailwind CSS v4), published as a static site on GitHub Pages at https://orhys.github.io. Type is IBM Plex Mono, self-hosted by `next/font`. Material UI (with Emotion) styles the navbar; its CSS goes in `@layer mui`, between Tailwind's base and utilities.

- Page: `src/app/page.tsx`
- Copy: `src/content/site.ts` (facts from orhys.com v1)
- Image: `public/illustration/pose-0.webp`, generated with Weave from reference photos and cut out

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # the page prerenders as static
```

## Deploy (GitHub Pages)

The site is a static export (`output: "export"` in `next.config.ts`): `npm run build` writes plain HTML, CSS and JS to `out/`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to https://orhys.github.io. You can also run it by hand from the Actions tab.

One-time setup: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

Static-export limits: no image optimisation (images are served as they are, so keep them small), no server code, and `cacheComponents` / `partialPrefetching` stay off.
