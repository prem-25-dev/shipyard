# ShipYard

A product catalog built with Next.js, React, and TypeScript. The home page
renders a responsive grid from typed product data, and each card links to a
pre-rendered product detail page.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` to
create a production build and `npm start` to serve it.

## Project structure

- `app/data/products.ts` defines the `Product` type, catalog data, and lookup helper.
- `app/components/ProductCard.tsx` renders a reusable, linked product card.
- `app/products/[id]/page.tsx` renders product details and pre-builds the catalog routes.
- `app/not-found.tsx` provides the not-found page for unknown product IDs.
