# orhys-portfolio-2

Orhys Brown's portfolio, dead simple: the illustration centred at the top, fading into the black, with the name on its left and a short intro on its right (stacked on phones); then one column of plain text and links. Things fade up on load, and text fades out at the bottom edge of the screen. Next.js (App Router, TypeScript, Tailwind CSS v4), deployed on Vercel. No web fonts, no client-side JavaScript of its own.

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

## Deploy on Vercel

Import the GitHub repo in Vercel. The defaults work: framework preset Next.js, root directory is the repo root, no environment variables.
