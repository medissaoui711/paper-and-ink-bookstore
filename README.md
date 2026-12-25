# Paper & Ink — English Bookstore

A single-file, English-language online bookstore prototype. No build step, no dependencies: open `index.html` and everything works.

**Live demo:** https://paper-and-ink-bookstore.vercel.app

## What is inside

- **Home** — hero, category chips and this week's picks.
- **Catalog & advanced search** — text search across title, author and publisher; filters for category, maximum price, minimum rating, in-stock only and on-sale only; six sort orders.
- **Book detail** — description, pages, first publication year, publisher, availability, quantity picker and related titles.
- **Cart** — quantity editing, removal, subtotal, free delivery over $50 (otherwise $5), and a cash-on-delivery order form. The cart persists in the visitor's browser via `localStorage`.

Routing is hash-based (`#home`, `#catalog`, `#book/<id>`, `#cart`), so the whole store is one static file that can be hosted anywhere.

## Design system

Paper background `#FBF7EE`, navy ink `#1B2A4A`, burgundy primary `#7A2E3A`, muted gold `#B9975B` for decoration and stars only. Fraunces for book titles, Inter for the interface. Logical CSS properties throughout, visible keyboard focus, and `prefers-reduced-motion` support.

## Honest status

This is a prototype. The eight books, prices and stock states are sample data, covers are CSS-drawn placeholders, and order confirmation is front-end only — no server receives orders yet.

## Run it

Open `index.html` in a browser, or serve the folder with any static host.
