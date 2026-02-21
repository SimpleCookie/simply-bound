import type { FastifyInstance } from 'fastify'
import { cursorQuerySchema, updateProfileSchema } from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { writeAuditLog } from '../audit/audit-log'
import { requireAuth } from '../common/auth-guards'

export const registerUserRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get('/me', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const user = await prisma.user.findFirst({ where: { id: userId, deletedAt: null } })
    if (!user) {
      return reply.status(404).send({ type: 'NotFound', message: 'User not found' })
    }

    return reply.send(user)
  })

  app.patch('/me', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = updateProfileSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid profile payload' })
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: parsed.data,
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'users.profile_updated',
      entityType: 'user',
      entityId: userId,
      metadata: {},
    })

    return reply.send(updated)
  })

  app.get('/', async (request) => {
    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const users = await prisma.user.findMany({
      where: { deletedAt: null },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: parsed.limit + 1,
      ...(cursor
        ? {
          cursor: { id: cursor.id },
          skip: 1,
        }
        : {}),
      select: {
        id: true,
        displayName: true,
        avatarUrl: true,
        photoUrls: true,
        bio: true,
        age: true,
        gender: true,
        education: true,
        createdAt: true,
      },
    })

    const hasNext = users.length > parsed.limit
    const items = hasNext ? users.slice(0, parsed.limit) : users
    const last = items[items.length - 1]

    return {
      items,
      nextCursor: hasNext && last ? encodeCursor(last.createdAt, last.id) : null,
    }
  })
}
