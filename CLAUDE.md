# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server at http://localhost:5173
npm run build        # Type-check + production build
npm run test         # Run tests once
npm run test:watch   # Run tests in watch mode
```

To run a single test file: `npx vitest run src/App.test.tsx`

The dev server proxies `/api/*` to `http://localhost:3000` — the backend (workshop-starter from Lab 1) must be running for API calls to work.

## Architecture

React 18 + TypeScript app built with Vite. Styling uses CSS Modules exclusively (no Tailwind or CSS-in-JS).

**Data flow:** `App.tsx` fetches `/api/products` via `api.ts` on mount, stores results in local state, and renders them. `api.ts:fetchProducts()` handles both a bare array response and a `{ items }` envelope from the backend.

**Key files:**
- `src/types.ts` — `Product` interface shared across the app
- `src/api.ts` — `fetchProducts()` API helper
- `src/App.tsx` — root component managing fetch state
- `src/App.module.css` — CSS Module pattern to follow for new components

**Testing pattern:** Vitest + React Testing Library + jsdom. Tests mock `fetch` directly. See `src/App.test.tsx` as the reference example. Setup file: `src/test/setup.ts`.

## Conventions

- CSS Modules: each component gets a `ComponentName.module.css` alongside it
- Component props are typed inline or with a local interface in the same file
- `Product` type from `src/types.ts` is the canonical shape for product data
