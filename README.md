# Paper & Ink — Next.js app (Phase 1)

English-language online bookstore rebuilt from the single-file prototype
on Next.js (App Router) with TypeScript. No UI libraries; the design
system (paper `#FBF7EE`, ink `#1B2A4A`, burgundy `#7A2E3A`, gold
`#B9975B`, Fraunces + Inter) is carried over verbatim.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Structure

- `app/` — routes: `/` home, `/catalog` advanced search,
  `/books/[slug]` book detail (real URLs, statically generated),
  `/cart` cart and cash-on-delivery form.
- `components/` — header, book card, category chips, catalog filters,
  book actions, cart.
- `lib/books.ts` — the eight sample books, single data source for now.
  Phase 2 replaces this file with database queries.
- `lib/cart.tsx` — cart state persisted in `localStorage` under
  `paper-ink-cart`, same key and line shape as the prototype.

## Honest status

Phase 1 of the plan in the prototype repository. This is still a
prototype: sample data, CSS-drawn placeholder covers, and order
confirmation is front-end only — no server receives orders yet, no
database, no payments, no accounts. Free delivery over $50, otherwise
$5, cash on delivery.
