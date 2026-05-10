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

- **Telemedicine Care** (`artifacts/telemedicine-care`): React + Vite web app served at `/` with navy/white telemedicine UI, homepage, doctor listings, doctor profiles, appointment booking, confirmation, prescription upload, mock payment, and video consultation join flow.
- **Telemedicine Care PWA**: The web app includes an installable app manifest, mobile app metadata, service worker registration, offline shell caching, and an install prompt button when supported by the browser.
- **API Server** (`artifacts/api-server`): Express API served at `/api`. Includes health routes and telemedicine routes for departments, doctors, emergency doctors, summary stats, appointments, upload metadata, mock payments, and Jitsi consultation room URLs.
- **Canvas** (`artifacts/mockup-sandbox`): Design preview sandbox served at `/__mockup`.

## Telemedicine API

The telemedicine contract is defined in `lib/api-spec/openapi.yaml` and generated into `lib/api-client-react` and `lib/api-zod`. Current endpoints live under `/api/telemedicine/*` and use in-memory sample data/storage for the first build.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/telemedicine-care run dev` — run the Telemedicine Care frontend locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
