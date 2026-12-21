# orhys-portfolio-2

Second version of Orhys Brown's portfolio. One static page built with Next.js (App Router, TypeScript, Tailwind CSS v4), made to deploy on Vercel.

## What's on the page

- **Intro**: a station platform where the illustrated character walks in waving, steps forward and jumps. It stacks four cut-out poses (`public/illustration/pose-*.webp`) and swaps their opacity on a timeline. It plays once per browser tab and is skipped for deep links and `prefers-reduced-motion`. "Replay intro" in the nav plays it again.
- **Hero**: the seated pose is drawn on a Three.js plane with a golden-angle disc blur shader (`src/components/HeroFigure.tsx`). It comes into focus as the intro lifts, tilts toward the pointer and blurs again as you scroll away. Without WebGL the still image stays.
- **Stack, Selected work, The line so far, Get in touch**: copy lives in `src/content/site.ts`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # the page prerenders as static
```

## Deploy on Vercel

Import the GitHub repo in Vercel. The defaults work: framework preset Next.js, root directory is the repo root, no environment variables.

## Illustrations

Generated with Weave (Nano Banana 3) from three reference photos, as one five-pose character sheet so the face and clothes stay consistent, then cut out on a shared baseline with a small Python script (background flood fill, per-figure masks). The source sheet and script live outside this repo.
