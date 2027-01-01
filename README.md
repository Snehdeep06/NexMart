# NexMart

Premium multi-vendor marketplace frontend — Next.js App Router, Tailwind CSS v4, shadcn/ui primitives and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/` — root layout (fonts, metadata, providers), home page, not-found
- `components/layout/` — announcement bar, site header, category nav, mobile nav sheet, footer
- `components/cart/` — slide-out bag with quantity controls and free-shipping progress
- `components/product/` — product card, ranked best-seller row, rating, wishlist and quick-add buttons
- `components/home/` — hero, value props, categories, trending, promo, best sellers, makers, newsletter
- `components/providers/` — client-side store (bag + wishlist state via context/reducer)
- `components/ui/` — shadcn/ui primitives
- `data/` — categories, vendors, products and navigation (swap for API calls when the backend lands)
- `types/` — catalogue domain types
- `lib/` — formatting, layout constants, `api/` data-access seams
- `public/images/` — editorial product, category, vendor and campaign imagery

## Design tokens

Defined in `app/globals.css`: paper white, warm ivory surfaces, charcoal ink and a burnt-sienna accent, with Instrument Sans for display type and Inter for body copy.

## Status

- [x] Home page and reusable global components
- [ ] Product listing page
- [ ] Product details page
- [ ] Cart page and checkout
- [ ] Authentication and customer account
