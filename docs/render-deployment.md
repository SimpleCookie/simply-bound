# Render Deployment Guide

## Services

Use `render.yaml` blueprint to create:
- backend staging (`branch: staging`)
- backend production (`branch: production`)
- frontend staging (`branch: staging`)
- frontend production (`branch: production`)

## Backend environment variables

Configure at least:
- `DATABASE_URL`
- `COOKIE_SECRET`
- `ACCESS_TOKEN_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI`
- `FRONTEND_URL`
- `PORT=4000`

## Database

Provision Render PostgreSQL and connect `DATABASE_URL` to both backend services.

## Build and start behavior

Backend uses Docker (`backend/Dockerfile`) and exposes `/health/live`.
Frontend builds static assets from `frontend/dist`.

## Branch strategy

- `staging`: integration and QA environment
- `production`: release environment

Recommended flow:
1. Merge feature branches into `staging`
2. Validate staging
3. Promote staging commit to `production`

## Post-deploy checks

- `GET /health/live` returns `status: ok`
- `GET /health/ready` confirms DB connectivity
- Frontend can call backend `/api/v1/*` with CORS + cookies enabled
