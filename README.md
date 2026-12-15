# Virtualization Market Intelligence

A responsive React dashboard prototype for comparing virtualization providers, products, countries of origin, and regional market-share charts. Vendor product pages are linked where available.

The market-share chart currently uses **illustrative demo values only** to demonstrate the interactive regional views. These percentages are not verified market research and must be replaced with comparable, attributable data before publication. Provider capability and India-presence gaps remain explicitly marked.

The current project is a Next.js frontend; it does not yet include a FastAPI service or PostgreSQL database. The sample catalog and chart values live in `src/data/catalog.ts`.

## Run locally

Requires Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

“Verified” means a statement was found on the linked vendor primary source; it is not an independent assessment. The source review date is shown alongside each citation. “Unverified” means the current source set does not establish that claim. Demo market-share values are illustrative placeholders, not actual estimates; adoption values remain unverified.
