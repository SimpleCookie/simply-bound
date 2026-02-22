import type { FastifyInstance } from 'fastify'
import {
  createEventPlanSchema,
  createEventRequestSchema,
  cursorQuerySchema,
  updateEventPlanStatusSchema,
} from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { writeAuditLog } from '../audit/audit-log'
import { requireAuth } from '../common/auth-guards'

export const registerEventRoutes = async (app: FastifyInstance): Promise<void> => {
  app.post('/requests', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = createEventRequestSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid event request' })
    }

    const eventRequest = await prisma.eventRequest.create({
      data: {
        requesterUserId: userId,
        eventType: parsed.data.eventType,
        city: parsed.data.city,
        notes: parsed.data.notes,
        requestedAt: new Date(parsed.data.requestedAt),
        status: 'open',
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'events.request_created',
      entityType: 'event_request',
      entityId: eventRequest.id,
      metadata: {},
    })

    return reply.status(201).send(eventRequest)
  })

  app.get('/requests', async (request) => {
    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const rows = await prisma.eventRequest.findMany({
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

    const parsed = createEventPlanSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid event plan payload' })
    }

    const eventRequest = await prisma.eventRequest.findFirst({
      where: { id: parsed.data.eventRequestId, deletedAt: null, status: 'open' },
    })

    if (!eventRequest) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event request not available' })
    }

    const eventPlan = await prisma.eventPlan.create({
      data: {
        eventRequestId: eventRequest.id,
        requesterUserId: eventRequest.requesterUserId,
        matchedUserId: parsed.data.matchedUserId,
        startsAt: new Date(parsed.data.startsAt),
        meetingPoint: parsed.data.meetingPoint,
        status: 'proposed',
      },
    })

    await prisma.eventRequest.update({
      where: { id: eventRequest.id },
      data: { status: 'matched' },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'events.plan_created',
      entityType: 'event_plan',
      entityId: eventPlan.id,
      metadata: { eventRequestId: eventRequest.id },
    })

    return reply.status(201).send(eventPlan)
  })

  app.patch<{ Params: { id: string } }>('/plans/:id/status', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = updateEventPlanStatusSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid status payload' })
    }

    const eventPlan = await prisma.eventPlan.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!eventPlan) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event plan not found' })
    }

    if (![eventPlan.requesterUserId, eventPlan.matchedUserId].includes(userId)) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Not part of this event plan' })
    }

    const updated = await prisma.eventPlan.update({
      where: { id: eventPlan.id },
      data: {
        status: parsed.data.status,
      },
    })

    if (parsed.data.status === 'accepted') {
      await prisma.conversation.upsert({
        where: { eventPlanId: eventPlan.id },
        create: { eventPlanId: eventPlan.id },
        update: {},
      })
    }

    return reply.send(updated)
  })
}
