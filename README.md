# orhys-portfolio-2

Orhys Brown's portfolio: one simple page on black. Next.js (App Router, TypeScript, Tailwind CSS v4), made to deploy on Vercel. Server-rendered only: no client-side JavaScript of its own.

- Layout: the illustration holds the left half on desktop (top of the page on phones); a short text column beside it with name and role, one line about the work, then Work, Experience, Stack and Contact.
- Copy: `src/content/site.ts`
- Image: `public/illustration/pose-0.webp`, generated with Weave (Nano Banana 3) from reference photos and cut out.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # the page prerenders as static
```

## Deploy on Vercel

Import the GitHub repo in Vercel. The defaults work: framework preset Next.js, root directory is the repo root, no environment variables.
