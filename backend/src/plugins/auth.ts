import type { FastifyInstance } from 'fastify'
import { verifyAccessToken } from '../infrastructure/tokens'

export const registerAuthHook = (app: FastifyInstance): void => {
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
}
