# TravSim Digital Storefront

TravSim is a responsive digital goods experience that showcases a curated catalog of ebooks. The assessment implementation focuses on product discovery, reusable UI primitives, and state management best practices with TypeScript and Redux Toolkit.

## Highlights
- Opinionated Redux Toolkit setup with typed slices, selectors, and a persist layer that keeps the cart in `localStorage` without exposing implementation details.
- Static product catalog sourced from `src/data/products.ts` with derived selectors for filtering, sorting, and detail lookups.
- Modular UI components (`ProductCard`, `ProductGrid`, `CartDrawer`, etc.) designed for reuse across future pages.
- Tailwind + DaisyUI styling tuned for mobile and desktop with accessible dialogs and drawers.

## Getting Started
```bash
npm install
npm run dev
```
The app is served at http://localhost:5173 by default.

## Available Scripts
- `npm run dev` – start the Vite development server.
- `npm run build` – type-check and generate a production build.
- `npm run lint` – run ESLint with the project rules.
- `npm run preview` – preview the production build locally.

## Project Structure
- `src/data` – static product data set.
- `src/features` – reusable UI elements for products and cart.
- `src/store` – Redux Toolkit slices, selectors, and store configuration (with lightweight persistence + dynamic reducer injection hooks).
- `src/pages` – page-level layouts (e.g., catalog home, 404).
- `src/widgets` – global layout elements (header, footer).
