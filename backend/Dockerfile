FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable

FROM base AS deps
COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY backend/package.json ./backend/package.json
COPY packages/shared/package.json ./packages/shared/package.json
COPY packages/api-client/package.json ./packages/api-client/package.json
RUN pnpm install --frozen-lockfile=false

FROM deps AS build
COPY . .
RUN pnpm --filter @simply-bound/shared build
RUN pnpm --filter @simply-bound/backend prisma:generate
RUN pnpm --filter @simply-bound/backend build

FROM node:22-alpine AS runtime
WORKDIR /app
RUN corepack enable
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/backend/node_modules ./backend/node_modules
COPY --from=build /app/backend/package.json ./backend/package.json
COPY --from=build /app/backend/dist ./backend/dist
COPY --from=build /app/backend/src ./backend/src
COPY --from=build /app/backend/prisma ./backend/prisma
COPY --from=build /app/packages/shared ./packages/shared
ENV NODE_ENV=production
EXPOSE 4000
CMD ["sh", "-c", "corepack enable && pnpm --dir backend exec prisma db push && pnpm --dir backend dev"]
