import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { prisma } from '../../infrastructure/prisma'
import { requireAdmin } from '../common/auth-guards'

const toggleSchema = z.object({
  enabled: z.boolean(),
  description: z.string().max(300).nullable(),
})

export const registerFeatureFlagRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get('/', async () => {
    const flags = await prisma.featureFlag.findMany({
      orderBy: { key: 'asc' },
    })

    return { items: flags }
  })

  app.put<{ Params: { key: string } }>('/:key', async (request, reply) => {
    const adminUserId = await requireAdmin(request, reply)
    if (!adminUserId) {
      return
    }

    const parsed = toggleSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid feature flag payload' })
    }

    const flag = await prisma.featureFlag.upsert({
      where: { key: request.params.key },
      create: {
        key: request.params.key,
        enabled: parsed.data.enabled,
        description: parsed.data.description,
      },
      update: {
        enabled: parsed.data.enabled,
        description: parsed.data.description,
      },
    })

    return reply.send(flag)
  })
}
