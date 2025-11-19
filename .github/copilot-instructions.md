<!-- Auto-generated guidance for AI coding agents working on this repo. -->
# Copilot / AI Agent Instructions — headless-ecommerce

Purpose: give an AI agent immediate, actionable context for making safe, correct edits in this codebase.

Big picture
- This is a Next.js (v15) monolithic frontend application that serves multiple stores/locales. It uses React 19, Turbopack in dev/build, and is configured to output a `standalone` build for Docker.
- Key responsibilities:
  - Routing, store detection and auth are handled in `src/middleware.ts` (multi-store, `withCode` logic, prefers rewrites over redirects).
  - Backend/API interactions are encapsulated under `src/actions/` (cart, product, checkout, auth, etc.).
  - UI is composed of local components in `src/components/` and external internal packages such as `headless-ui-components` (listed as a git dependency in `package.json`).
  - Build and runtime behaviour is heavily influenced by `next.config.mjs` (transpilePackages, headers, cache rules, experimental features).

Key files & where to look
- `next.config.mjs` — bundle/analyzer flags, `transpilePackages`, headers & cache policy, `output: 'standalone'` (Docker), and experimental flags used in development.
- `src/middleware.ts` — store resolution, cookie setting (`utils/cookies`), auth redirects (uses `constants/route` and `constants/customer`). Any change to routing or store resolution must be validated here.
- `src/constants/route.ts` and `src/constants/customer.ts` — canonical route and cookie keys used across the app.
- `src/actions/` — domain-level APIs used by components and pages; follow patterns here to add new server interactions.
- `src/cache/` — in-repo cache helpers and keys. Use these when adding caching or reading cached product/store data.
- `package.json` — scripts used by developers: `dev`, `build`, `start`, `lint`, `type-check`, and the git-based internal dependencies (e.g., `headless-ui-components`).
- `Dockerfile.dev`, `docker-compose.yml`, `Makefile` — Docker-based workflows and Make targets for starting/stopping containers.
- `scripts/README.md` and `src/modules/translation/README.md` — useful module-specific notes that explain project scripts and translation handling.

Developer workflows (commands you can run)
- Local dev (fast): `npm install` -> `npx husky install` -> `npm run dev` (runs `next dev --turbopack`).
- Build & serve production locally: `npm run build && npm run start`.
- Docker (dev): `docker-compose up -d --build` or `make start-development`.
- Docker (production emulation): `docker build -t headless-ecommerce . && docker run -p 3000:3000 --env-file .env headless-ecommerce`.
- Lint / types: `npm run lint` / `npm run lint:fix` / `npm run type-check`.
- Bundle analysis: set `NEXT_PUBLIC_ANALYZE=true` (or `ANALYZE=true`) and run the build script.

Project-specific conventions & patterns
- Store routing / locales: stores are resolved by matching `host` and optional store code in the pathname. The middleware writes `CURRENT_STORE_CODE`, `CURRENT_LOCALE`, and `STORE_DETAILS` cookies — keep cookie key usage consistent with `src/constants/customer.ts`.
- Redirect vs rewrite: middleware prefers rewrites (performance) where `withCode` is false and only redirects when `withCode` is true. Preserve this behaviour when editing middleware.
- Internal packages: several internal packages are referenced as git URLs in `package.json` (for example `headless-ui-components`, `headless-api-wrapper`). `next.config.mjs` includes these under `transpilePackages` — when editing those packages either publish them or update the local workspace and re-run install/build so Next.js transpiles them correctly.
- Images & caching: `next.config.mjs` enables aggressive caching headers for assets and broad remote image patterns — changes to image handling must account for those headers and `remotePatterns`.
- Experimental features: server actions, CSS chunking and package import optimization are enabled — expect non-standard build transforms; run `npm run build` to validate changes.

Integration points & external dependencies
- Backend API wrapper: `headless-api-wrapper` (git dep) — domain-level API calls originate from `src/actions/` and rely on this wrapper.
- UI library: `headless-ui-components` — component library used by pages; when changing UI primitives review both this repo and `headless-ui-components` in the workspace (`/var/www/html/headless-ui-components/src/components`).
- Analytics and RFQ: `headless-analytics-scripts`, `headless-rfq`, `headless-form-based` — these are integrated as git deps; be cautious when bumping versions.
- Environment: `.env.example` + `dotenv-safe` usage in `next.config.mjs` — missing required env vars may block builds.

Safety & verification checklist before PR
- Run `npm run type-check` and `npm run lint`.
- Run `npm run build` (use `NEXT_PUBLIC_ANALYZE=true` if bundle-size changes are suspected).
- If you change middleware/routing, test multi-store behaviour: add host entries and verify `setCookies` and redirects/rewrites.
- If you update internal git dependencies, ensure `transpilePackages` still lists them and re-run `npm install`.

Examples (quick references)
- Where store detection happens: `src/middleware.ts` — look for `getStoreConfigurations()` and `setCookies(res, "CURRENT_STORE_CODE", currentStoreCode)`.
- Where routes are defined: `src/constants/route.ts` (used by middleware and pages).
- Dev command: ``npm run dev`` (uses Turbopack). Docker dev: ``docker-compose up -d --build``.

If something is missing
- Ask for the exact environment variables you need (share `.env.example` and the section you want to modify). If a dependency is git-hosted and not published, ask whether to update it in-place in the sibling `headless-ui-components` workspace or to publish a new version.

Feedback request: review these notes and tell me which parts you want expanded (for example: deeper walkthrough of `src/actions`, component patterns in `src/components`, or step-by-step local debugging tips).
