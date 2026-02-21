import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

let app: Awaited<ReturnType<(typeof import('./app'))['buildApp']>>

vi.mock('./infrastructure/prisma', () => ({
  prisma: {
    $queryRaw: vi.fn(),
  },
}))

const ensureTestEnv = () => {
  process.env['NODE_ENV'] = process.env['NODE_ENV'] ?? 'test'
  process.env['PORT'] = process.env['PORT'] ?? '4000'
  process.env['DATABASE_URL'] = process.env['DATABASE_URL'] ?? 'postgresql://postgres:postgres@localhost:5432/simply_bound'
  process.env['COOKIE_SECRET'] = process.env['COOKIE_SECRET'] ?? 'dev_cookie_secret_please_change'
  process.env['ACCESS_TOKEN_SECRET'] = process.env['ACCESS_TOKEN_SECRET'] ?? 'dev_access_secret_please_change'
  process.env['GOOGLE_CLIENT_ID'] = process.env['GOOGLE_CLIENT_ID'] ?? 'google_client_id'
  process.env['GOOGLE_CLIENT_SECRET'] = process.env['GOOGLE_CLIENT_SECRET'] ?? 'google_client_secret'
  process.env['GOOGLE_REDIRECT_URI'] = process.env['GOOGLE_REDIRECT_URI'] ?? 'http://localhost:4000/api/v1/auth/google/callback'
  process.env['FRONTEND_URL'] = process.env['FRONTEND_URL'] ?? 'http://localhost:5173'
}

describe('backend smoke', () => {
  beforeAll(async () => {
    ensureTestEnv()
    const { buildApp } = await import('./app')
    app = buildApp()
    await app.ready()
  })

  afterAll(async () => {
    if (app) {
      await app.close()
    }
  })

  it('responds to liveness probe', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health/live',
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ status: 'ok' })
  })

  it('rejects unauthenticated auth/me access', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toEqual({
      type: 'Unauthorized',
      message: 'Authentication required',
    })
  })
})
