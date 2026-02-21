import type { FastifyInstance } from 'fastify'
import { prisma } from '../infrastructure/prisma'

export const registerHealthRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get('/health/live', async () => ({ status: 'ok' }))

  app.get('/health/ready', async (_, reply) => {
    await prisma.$queryRaw`SELECT 1`
    return reply.send({ status: 'ready' })
  })
}
