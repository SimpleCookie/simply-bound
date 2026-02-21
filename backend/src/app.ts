import fastifyCookie from '@fastify/cookie'
import fastifyCors from '@fastify/cors'
import Fastify from 'fastify'
import { registerHealthRoutes } from './api/health'
import { registerApiV1Routes } from './api/v1'
import { env } from './infrastructure/env'
import { logger } from './infrastructure/logger'
import { verifyAccessToken } from './infrastructure/tokens'
import { registerRateLimit } from './plugins/rate-limit'

export const buildApp = () => {
  const app = Fastify({ loggerInstance: logger })

  const isAllowedDevOrigin = (origin: string): boolean => {
    if (origin === env.FRONTEND_URL) {
      return true
    }

    if (env.NODE_ENV !== 'development') {
      return false
    }

    return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  }

  app.register(fastifyCors, {
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true)
        return
      }

      callback(null, isAllowedDevOrigin(origin))
    },
    credentials: true,
  })

  app.register(fastifyCookie, {
    secret: env.COOKIE_SECRET,
  })

  app.register(registerRateLimit)

  app.addHook('preHandler', async (request) => {
    const header = request.headers.authorization
    if (!header || !header.startsWith('Bearer ')) {
      return
    }

    const token = header.replace('Bearer ', '')
    const verified = verifyAccessToken(token)
    if (verified) {
      request.authUserId = verified.userId
    }
  })

  app.register(registerHealthRoutes)

  app.register(async (v1) => {
    await registerApiV1Routes(v1)
  }, { prefix: '/api/v1' })

  return app
}
