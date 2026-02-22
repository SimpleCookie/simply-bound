# Copilot Instructions for Simply Bound

## Prisma workflow requirements

- When changing `backend/prisma/schema.prisma` (model names, fields, relations, mappings), always run Prisma client generation before finishing:
  - `pnpm --dir backend prisma:generate`
- If backend code uses renamed Prisma delegates (for example `prisma.eventRequest` instead of `prisma.walkRequest`), regenerate Prisma client immediately.
- If the editor still shows stale Prisma types after generation, restart the TypeScript server.

## Type safety requirements

- Keep TypeScript strictness enabled; do not weaken strict compiler settings.
- Do not use `any` (explicit or implicit). Prefer concrete types, unions, generics, and inferred types.
- All changes must compile without TypeScript errors in affected packages.
- Before completing backend or shared changes, validate with:
  - `pnpm --filter @simply-bound/shared build`
  - `pnpm --filter @simply-bound/backend build`
- Before completing frontend API usage changes, validate with:
  - `pnpm --filter @simply-bound/api-client build`
  - `pnpm --dir frontend build`

## Frontend component structure requirements

- Keep React component files to one exported component per file.
- Do not define multiple component declarations in a single frontend component file (including nested local component blocks); extract additional UI pieces into their own files.
- Prefer colocating small presentational components in the same feature folder, but still as separate files.

## Validation requirements (tests + builds)

- Before finalizing any change, run the relevant test commands for the packages you touched.
- Minimum test baseline for cross-package changes:
  - `pnpm --filter @simply-bound/shared test`
  - `pnpm --filter @simply-bound/backend test`
  - `pnpm --filter @simply-bound/api-client test`
  - `pnpm --dir frontend test`
- Run build validation before finishing:
  - `pnpm --filter @simply-bound/shared build`
  - `pnpm --filter @simply-bound/backend build`
  - `pnpm --filter @simply-bound/api-client build`
  - `pnpm --dir frontend build`
- If a command fails, fix relevant errors introduced by the current change before finalizing.

## Completion checklist for schema-related edits

1. Update schema and code.
2. Run `pnpm --dir backend prisma:generate`.
3. Run relevant package tests and builds, then resolve all type errors.
4. Only then finalize.