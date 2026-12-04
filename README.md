# ShipYard

A product-catalog storefront built with Next.js + TypeScript.

- **Live site:** https://prem-25-dev.github.io/shipyard/
- **Lighthouse Performance:** 97 (mobile, home page and product page, measured on the live site)

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| 97 | 95 | 100 | 100 |

![Lighthouse report for the live home page](docs/lighthouse-home.png)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run build` writes a
static export to `out/`, served under the `/shipyard` base path.

## What it does

Browse a product grid and open a detail page for each product. Optimized with
`next/image` (reserved dimensions, lazy loading, `priority` on the product hero),
`next/font`, `next/dynamic` for reviews, and per-page metadata.

## Resilient states

- `app/loading.tsx`: loading placeholder while a route loads
- `app/error.tsx`: client error boundary with a **Try again** retry button
- `app/not-found.tsx`: friendly 404 for unknown product IDs

## Deployment

`next.config.ts` sets `output: "export"`, `basePath: "/shipyard"`,
`trailingSlash: true` and `images.unoptimized: true`.
`.github/workflows/deploy.yml` runs `npm ci` and `npm run build`, then publishes `out/`
to GitHub Pages on every push.

## Project structure

- `app/data/products.ts` defines the `Product` type, catalog data, and lookup helper.
- `app/components/ProductCard.tsx` renders a reusable, linked product card.
- `app/products/[id]/page.tsx` renders product details and pre-builds the catalog routes.
- `app/lib/asset.ts` prefixes public asset paths with the base path for `next/image`.
