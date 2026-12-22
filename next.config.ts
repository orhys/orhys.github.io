import type { NextConfig } from "next";

// Static export for GitHub Pages (orhys.github.io): `next build` writes plain
// HTML/CSS/JS to out/, and .github/workflows/deploy.yml publishes it.
// A static export has no server, so: no image optimisation (images are served
// as-is), and Cache Components / Partial Prefetching stay off (not supported
// with output: "export" yet).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
