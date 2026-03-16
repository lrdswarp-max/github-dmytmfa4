# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### CidadãoMetrics (`artifacts/cidadao-metrics`)
Internal dashboard for municipal satisfaction surveys. Frontend-only (mock data), no backend.

**Stack:** React + Vite + TypeScript + Tailwind + Recharts + TanStack Query + Wouter

**Pages:**
- `/login` — Email/password login (accepts any valid email)
- `/` — Dashboard Geral (NPS gauge, trends, rankings)
- `/orgaos` — Órgãos e Secretarias (accordion, drawer details)
- `/mandato` — Avaliação de Mandato (zone grid, tags)
- `/feedbacks` — Feedbacks (radar chart, comments list)
- `/totens` — Monitoramento de Totens (status grid)
- `/relatorios` — Relatórios (table + print export)

**Key files:**
- `src/data/mockData.ts` — all mock data (30 days, ~5000 avaliacoes)
- `src/types/index.ts` — TypeScript types mirroring Supabase schema
- `src/context/FilterContext.tsx` — global period + município filter
- `.env` — `VITE_USE_MOCK_DATA=true`

**Supabase integration:** Stubbed with `// TODO: substituir por query Supabase` comments. Set `VITE_USE_MOCK_DATA=false` and configure `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` to switch to live data.

**Deploy:** `vercel.json` at workspace root for SPA routing. Variables needed: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_USE_MOCK_DATA=false`.

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── cidadao-metrics/    # CidadãoMetrics React app
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── .env.example            # Env vars template
├── vercel.json             # SPA routing for Vercel deploy
└── package.json
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
