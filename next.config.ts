import type { NextConfig } from "next";

// GitHub Pages serves this repo under /shipyard/, so every route and asset
// needs that prefix in production. Locally (npm run dev) it stays at /.
const basePath = process.env.NODE_ENV === "production" ? "/shipyard" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
