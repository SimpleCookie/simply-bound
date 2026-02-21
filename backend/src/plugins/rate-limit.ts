import type { FastifyInstance } from 'fastify'
import fastifyRateLimit from '@fastify/rate-limit'

export const registerRateLimit = async (app: FastifyInstance): Promise<void> => {
  await app.register(fastifyRateLimit, {
    max: 120,
    timeWindow: '1 minute',
    errorResponseBuilder: (_, context) => ({
      type: 'RateLimited',
      message: `Too many requests. Retry in ${context.after} seconds`,
      retryAfterSeconds: context.after,
    }),
  })
}
