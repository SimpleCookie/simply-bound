import type { FastifyInstance } from 'fastify'
import { cursorQuerySchema } from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { requireAuth } from '../common/auth-guards'

export const registerNotificationRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get('/', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const rows = await prisma.notification.findMany({
      where: { userId },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: parsed.limit + 1,
      ...(cursor
        ? {
          cursor: { id: cursor.id },
          skip: 1,
        }
        : {}),
    })

    const hasNext = rows.length > parsed.limit
    const items = hasNext ? rows.slice(0, parsed.limit) : rows
    const last = items[items.length - 1]

    return {
      items,
      nextCursor: hasNext && last ? encodeCursor(last.createdAt, last.id) : null,
    }
  })

  app.patch<{ Params: { id: string } }>('/:id/read', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const updated = await prisma.notification.updateMany({
      where: { id: request.params.id, userId },
      data: { readAt: new Date() },
    })

    if (updated.count === 0) {
      return reply.status(404).send({ type: 'NotFound', message: 'Notification not found' })
    }

    return reply.status(204).send()
  })
}
