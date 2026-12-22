# orhys-portfolio-2

Orhys Brown's portfolio, dead simple: one screen, centred. On desktop the text hangs just under the illustration's raised elbow and the two are centred together as one group: "HEY, I’M ORHYS." in Orhys's own handwriting (traced from a photo to `public/handwriting/hey-im-orhys.svg` by `scripts/trace-handwriting.py`), then role and place ("Software Engineer · New York"). The intro paragraphs are in `src/content/site.ts` but hidden for now. On phones and tablets the text sits under the figure. Everything fades up on load. Work, experience, stack and contact are still in `src/content/site.ts` but not on the page for now. Next.js (App Router, TypeScript, Tailwind CSS v4), deployed on Vercel. No web fonts, no client-side JavaScript of its own.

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
