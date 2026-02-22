# Simply Bound Monorepo

Production-grade MVP scaffold with feature-based architecture.

## 1) Monorepo structure

```text
.
├─ frontend/                      # React + Vite + TS app
├─ backend/                       # Fastify + Prisma + PostgreSQL API
├─ packages/
│  ├─ shared/                     # Domain types, ADTs, API contracts
│  └─ api-client/                 # Typed REST client for frontend
├─ .github/workflows/ci.yml
├─ render.yaml
├─ pnpm-workspace.yaml
└─ tsconfig.base.json
```

## 2) Workspace setup

- Package manager: pnpm workspaces
- Run all services in dev: `pnpm dev`
- Build all: `pnpm build`

## 3) Shared package

`packages/shared` contains:
- ADTs: `Option`, `Result`, `RemoteData`
- `ApiError` union
- Domain types for all MVP features
- Zod API v1 contracts
- `assertNever` for exhaustive switch checks

## 4) Backend architecture

Feature-based slices in `backend/src/features/*`, no `controllers/` or `services/` map layout.

### Why Prisma

Prisma is selected for MVP because it gives:
- type-safe database client
- fast schema evolution and migrations
- mature Postgres support
- lower initial implementation overhead for many vertical slices

## 5) API client

`packages/api-client` provides a typed client over `/api/v1/*`, consumes shared contracts and models.

## 6) Frontend integration

Frontend uses:
- TanStack Router
- TanStack Query
- Tailwind CSS
- Theme system via CSS variables + `data-theme`
- Dayjs for date formatting

## 7) Feature status in MVP scaffold

Implemented slices:
- auth (Google SSO stub + refresh rotation + cookie)
- users
- verification (BankID stub provider interface)
- walks (requests + plans + accept gate)
- messaging (requires accepted walk plan)
- notifications
- admin
- block/report
- feature flags
- audit logging

## 8) Messaging constraints

- One conversation per walk plan (`Conversation.walkPlanId` unique)
- Messaging only when walk plan status is `accepted`
- Cursor pagination on message list
- Frontend polling enabled in messaging list
- Message reports endpoint included
- Blocking prevents further messaging

## 9) GDPR minimization

Model stores only required MVP data:
- no free-form sensitive identity datasets
- no raw OAuth token persistence
- user profile minimal fields

## 10) Local development

1. Install dependencies: `pnpm install`
2. Copy env: `cp backend/.env.example backend/.env`
3. Start Postgres and set `DATABASE_URL`
4. Generate Prisma client: `pnpm --filter @simply-bound/backend prisma:generate`
5. Run migrations: `pnpm --filter @simply-bound/backend prisma:migrate`
6. Run apps: `pnpm dev`

### Docker Compose option

1. Ensure `backend/.env` exists (copy from `backend/.env.example`)
2. Ensure `frontend/.env` exists for frontend profile (copy from `frontend/.env.example`)
3. Start backend + db: `docker compose up -d --build`
4. Start full stack (includes frontend): `docker compose --profile fullstack up -d --build`
5. Backend container auto-runs `prisma db push` on startup to create/update schema
6. Run migrations from host when migration files are added: `pnpm --filter @simply-bound/backend prisma:migrate`
7. Seed realistic fixture data: `docker compose --profile fullstack exec backend sh -lc "corepack enable; pnpm --dir backend run prisma:seed"`
8. Stop containers: `docker compose down`

### Avoid recurring Windows `node_modules` permission/type issues

- The compose setup mounts workspace `node_modules` paths into Docker named volumes (not onto the host bind mount).
- This prevents Linux-owned files from being written into local package folders, which is the common cause of recurring VS Code TypeScript errors like missing `react`, `@prisma/client`, or `typescript/bin/tsc`.

If you already hit the issue before this fix, do this once:

1. Stop stack: `docker compose --profile fullstack down`
2. Remove stale local folders (PowerShell):
	- `Remove-Item -Recurse -Force node_modules, backend/node_modules, frontend/node_modules, packages/shared/node_modules, packages/api-client/node_modules -ErrorAction SilentlyContinue`
3. Reinstall locally: `pnpm install`
4. Regenerate Prisma client: `pnpm --dir backend prisma:generate`
5. Start stack again: `docker compose --profile fullstack up -d`

## 11) CI/CD

GitHub Actions example is available in `.github/workflows/ci.yml`.

## 12) Deployment

Render setup is provided in:
- `render.yaml`
- `docs/render-deployment.md`
