# SWAPI Explorer

A Next.js sandbox for learning and comparing the four core rendering strategies in the App Router — using the [Star Wars API](https://swapi.dev) as the data source.

> **Important:** Run `npm run build && npm run start` to see the rendering strategies behave correctly. In `npm run dev`, Next.js bypasses caching to support hot reload, so the difference between SSG, ISR, and SSR is not visible.

## Rendering Strategies

Each route is intentionally locked to a single rendering strategy. The **"Page rendered at"** timestamp on every page is the clearest way to observe the difference at runtime.

| Route                     | Strategy          | Mechanism                                | Cache duration        |
| ------------------------- | ----------------- | ---------------------------------------- | --------------------- |
| `/films`                  | **SSG**           | `export const dynamic = 'force-static'`  | ♾️ Until rebuild      |
| `/characters`             | **SSR**           | `export const dynamic = 'force-dynamic'` | ❌ Never cached       |
| `/characters/[id]` (1–10) | **SSG**           | `generateStaticParams`                   | ♾️ Until rebuild      |
| `/characters/[id]` (11+)  | **On-demand SSG** | Dynamic params fallback                  | ♾️ After first visit  |
| `/planets`                | **ISR**           | `export const revalidate = 60`           | Regenerates every 60s |
| `/search`                 | **CSR**           | `'use client'` + `fetch` in the browser  | Browser-controlled    |

### SSG — Static Site Generation (`/films`)

The six Star Wars films are fetched **once at build time**. Next.js writes a static HTML file that is served to every subsequent visitor with no server work and no API calls. The timestamp will never change until you run `npm run build` again.

### SSR — Server-Side Rendering (`/characters`)

The character list is rendered **on the server for every request**. The SWAPI people endpoint is called on each page load. Reload the page and the timestamp changes every time — nothing is cached.

### ISR — Incremental Static Regeneration (`/planets`)

Planets are pre-rendered at build time, exactly like SSG. After 60 seconds have elapsed, the **next incoming request** triggers a background regeneration. The visitor who triggers the revalidation still gets the stale HTML instantly — the updated version is served to the visitor after that. The timestamp only advances in 60-second increments.

```
[Build] → Render /planets.html (timestamp A)
[00:00] User visits → timestamp A (instant, from cache)
[01:01] User visits → timestamp A (instant) + background regen starts
[01:03] Regen done → /planets.html updated (timestamp B)
[01:04] User visits → timestamp B
```

### CSR — Client-Side Rendering (`/search`)

The page shell is static (built at compile time). No character data exists on the initial HTML. When the user submits a search, browser JavaScript calls the SWAPI API directly and React renders the results. No server is involved in data fetching.

### SSG with `generateStaticParams` (`/characters/[id]`)

`generateStaticParams` runs at build time and returns the IDs from the first SWAPI page (characters 1–10). These detail pages are pre-rendered as static files at build time.

Any ID **not** in that list (e.g. `/characters/11`) is generated **on the first request** and then cached indefinitely — this is called on-demand static generation. The page behaves like SSG after the first visit, but requires one server round-trip to prime the cache.

## Project Structure

```
src/
├── api/
│   └── swapi.ts              # Typed fetch wrappers for SWAPI endpoints
├── app/
│   ├── layout.tsx            # Root layout with navigation
│   ├── page.tsx              # Home — overview of all strategies
│   ├── films/
│   │   └── page.tsx          # SSG
│   ├── characters/
│   │   ├── page.tsx          # SSR
│   │   └── [id]/
│   │       └── page.tsx      # SSG + generateStaticParams
│   ├── planets/
│   │   └── page.tsx          # ISR (revalidate: 60s)
│   └── search/
│       ├── page.tsx          # Server shell
│       └── CharacterSearch.tsx  # CSR client component
├── components/
│   ├── atoms/
│   │   ├── Heading.tsx
│   │   └── StrategyBanner.tsx   # Colour-coded banner per strategy
│   ├── molecules/
│   │   ├── CharacterCard.tsx
│   │   ├── FilmCard.tsx
│   │   └── PlanetCard.tsx
│   └── organisms/
│       └── Navigation.tsx
├── lib/
│   └── utils.ts              # getIdFromUrl helper
└── models/
    ├── character.ts
    ├── film.ts
    └── planet.ts
```

## Stack

- **[Next.js 16](https://nextjs.org)** — App Router
- **[React 19](https://react.dev)**
- **[Tailwind CSS v4](https://tailwindcss.com)**
- **[TypeScript 5](https://www.typescriptlang.org)**
- **[SWAPI](https://swapi.dev)** — public Star Wars API (no key required)

## Getting Started

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Note that caching is disabled in dev mode — all pages behave like SSR.

### Production (recommended for testing strategies)

```bash
npm run build
npm run start
```

The build output will show each route's rendering mode and revalidation interval:

```
Route (app)           Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ƒ /characters
├ ● /characters/[id]
│ ├ /characters/1
│ ├ /characters/2
│ ├ /characters/3
│ └ [+7 more paths]
├ ○ /films
├ ○ /planets                  1m      1y
└ ○ /search


○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

## Scripts

| Command              | Description                    |
| -------------------- | ------------------------------ |
| `npm run dev`        | Start development server       |
| `npm run build`      | Build for production           |
| `npm run start`      | Start production server        |
| `npm run type-check` | Run TypeScript compiler check  |
| `npm run format`     | Format all files with Prettier |
