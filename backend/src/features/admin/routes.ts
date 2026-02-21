import type { FastifyInstance } from 'fastify'
import { cursorQuerySchema } from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { requireAdmin } from '../common/auth-guards'

export const registerAdminRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get('/reports', async (request, reply) => {
    const adminUserId = await requireAdmin(request, reply)
    if (!adminUserId) {
      return
    }

    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const rows = await prisma.userReport.findMany({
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

  app.get('/audit-logs', async (request, reply) => {
    const adminUserId = await requireAdmin(request, reply)
    if (!adminUserId) {
      return
    }

    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const rows = await prisma.auditLog.findMany({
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
}
