# orhys-portfolio-2

Orhys Brown's portfolio: one page on black. Next.js (App Router, TypeScript, Tailwind CSS v4), made to deploy on Vercel.

## Design

- **Type:** Instrument Serif for the big moments (name, statement, project names, email), Inter for body text, JetBrains Mono for small uppercase labels like `(02) Selected work`.
- **Hero:** the name, letters rising in one by one; role line; the illustration (`public/illustration/pose-0.webp`) with a "Hi, I'm Orhys." bubble by the waving hand (once on load, again on hover); a slowly rotating scroll badge.
- **About, Work, Experience, Toolkit, Contact**, each with a numbered label.
- **Work:** large project names. With a mouse, hovering a row dims the others, italicises the name and shows its screenshot following the cursor. On touch screens the screenshot sits under the row.
- **Contact:** a big email link, a copy-email button, LinkedIn, GitHub and the résumé. The header and footer show the local time in Brooklyn.
- Motion respects reduced-motion settings; sections ease in on scroll where the browser supports scroll-driven animations.

## Files

- Copy: `src/content/site.ts` (facts from orhys.com v1)
- Page: `src/app/page.tsx`, styles in `src/app/globals.css`
- Client pieces: `src/components/WorkList.tsx` (hover preview), `CopyEmail.tsx`, `Clock.tsx`
- Images: `public/illustration/pose-0.webp` (generated with Weave from reference photos and cut out), `public/projects/*.webp` (screenshots)

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # the page prerenders as static
```

## Deploy on Vercel

Import the GitHub repo in Vercel. The defaults work: framework preset Next.js, root directory is the repo root, no environment variables.
