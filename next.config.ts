import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (custom domain: https://ranahammad.me).
 *
 * The site is served from the domain root, so no `basePath` / `assetPrefix`
 * is needed. Features that require a Node.js server (rewrites, redirects,
 * headers, proxy, server actions, ISR, default image optimisation) are not
 * available in this mode.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // The default image optimiser needs a server; serve images as-is.
    unoptimized: true,
  },
  // Not supported together with `output: "export"`.
  cacheComponents: false,
  partialPrefetching: false,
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
