# orhys-portfolio-2

Orhys Brown's portfolio: a single Next.js page (App Router, TypeScript, Tailwind CSS v4) that shows one illustration, centered. Made to deploy on Vercel.

- Page: `src/app/page.tsx`
- Image: `public/illustration/pose-0.webp` (walking and waving), generated with Weave (Nano Banana 3) from reference photos and cut out on a transparent background
- In dark mode a soft light sits behind the figure so the black outfit stays readable

The earlier full version (intro, WebGL hero, projects, career line, contact) is commit `7840076`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # the page prerenders as static
```

## Deploy on Vercel

Import the GitHub repo in Vercel. The defaults work: framework preset Next.js, root directory is the repo root, no environment variables.
