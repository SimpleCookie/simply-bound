import type { FastifyInstance } from 'fastify'
import {
  createWalkPlanSchema,
  createWalkRequestSchema,
  cursorQuerySchema,
  updateWalkPlanStatusSchema,
} from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { writeAuditLog } from '../audit/audit-log'
import { requireAuth } from '../common/auth-guards'

export const registerWalkRoutes = async (app: FastifyInstance): Promise<void> => {
  app.post('/requests', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = createWalkRequestSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid walk request' })
    }

    const walkRequest = await prisma.walkRequest.create({
      data: {
        requesterUserId: userId,
        city: parsed.data.city,
        notes: parsed.data.notes,
        requestedAt: new Date(parsed.data.requestedAt),
        status: 'open',
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'walks.request_created',
      entityType: 'walk_request',
      entityId: walkRequest.id,
      metadata: {},
    })

    return reply.status(201).send(walkRequest)
  })

  app.get('/requests', async (request) => {
    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const rows = await prisma.walkRequest.findMany({
      where: { deletedAt: null },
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

  app.post('/plans', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = createWalkPlanSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid walk plan payload' })
    }

    const walkRequest = await prisma.walkRequest.findFirst({
      where: { id: parsed.data.walkRequestId, deletedAt: null, status: 'open' },
    })

    if (!walkRequest) {
      return reply.status(404).send({ type: 'NotFound', message: 'Walk request not available' })
    }

    const walkPlan = await prisma.walkPlan.create({
      data: {
        walkRequestId: walkRequest.id,
        requesterUserId: walkRequest.requesterUserId,
        matchedUserId: parsed.data.matchedUserId,
        startsAt: new Date(parsed.data.startsAt),
        meetingPoint: parsed.data.meetingPoint,
        status: 'proposed',
      },
    })

    await prisma.walkRequest.update({
      where: { id: walkRequest.id },
      data: { status: 'matched' },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'walks.plan_created',
      entityType: 'walk_plan',
      entityId: walkPlan.id,
      metadata: { walkRequestId: walkRequest.id },
    })

    return reply.status(201).send(walkPlan)
  })

  app.patch<{ Params: { id: string } }>('/plans/:id/status', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = updateWalkPlanStatusSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid status payload' })
    }

    const walkPlan = await prisma.walkPlan.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!walkPlan) {
      return reply.status(404).send({ type: 'NotFound', message: 'Walk plan not found' })
    }

    if (![walkPlan.requesterUserId, walkPlan.matchedUserId].includes(userId)) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Not part of this walk plan' })
    }

    const updated = await prisma.walkPlan.update({
      where: { id: walkPlan.id },
      data: {
        status: parsed.data.status,
      },
    })

    if (parsed.data.status === 'accepted') {
      await prisma.conversation.upsert({
        where: { walkPlanId: walkPlan.id },
        create: { walkPlanId: walkPlan.id },
        update: {},
      })
    }

    return reply.send(updated)
  })
}
