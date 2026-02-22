import type { FastifyInstance } from 'fastify'
import { randomUUID } from 'node:crypto'
import {
  createEventPlanSchema,
  createEventRequestSchema,
  cursorQuerySchema,
  showInterestSchema,
  updateEventRequestSchema,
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

  app.get<{ Params: { id: string } }>('/requests/:id', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const event = await prisma.eventRequest.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!event) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event not found' })
    }

    const [hasShownInterestRows, interestsCountRows] = await Promise.all([
      prisma.$queryRaw<Array<{ count: number }>>`
        SELECT COUNT(*)::int as count
        FROM "EventInterest"
        WHERE "eventRequestId" = ${event.id}
          AND "userId" = ${userId}
      `,
      prisma.$queryRaw<Array<{ count: number }>>`
        SELECT COUNT(*)::int as count
        FROM "EventInterest"
        WHERE "eventRequestId" = ${event.id}
      `,
    ])

    const hasShownInterest = (hasShownInterestRows[0]?.count ?? 0) > 0
    const interestsCount = interestsCountRows[0]?.count ?? 0

    return reply.send({
      id: event.id,
      requesterUserId: event.requesterUserId,
      eventType: event.eventType,
      city: event.city,
      notes: event.notes,
      requestedAt: event.requestedAt,
      status: event.status,
      createdAt: event.createdAt,
      deletedAt: event.deletedAt,
      isOwner: event.requesterUserId === userId,
      hasShownInterest,
      interestsCount,
    })
  })

  app.patch<{ Params: { id: string } }>('/requests/:id', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = updateEventRequestSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid event update payload' })
    }

    const event = await prisma.eventRequest.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!event) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event not found' })
    }

    if (event.requesterUserId !== userId) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Only event owner can edit this event' })
    }

    const updated = await prisma.eventRequest.update({
      where: { id: event.id },
      data: {
        eventType: parsed.data.eventType,
        city: parsed.data.city,
        notes: parsed.data.notes,
        requestedAt: new Date(parsed.data.requestedAt),
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'events.request_updated',
      entityType: 'event_request',
      entityId: event.id,
      metadata: {},
    })

    return reply.send(updated)
  })

  app.delete<{ Params: { id: string } }>('/requests/:id', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const event = await prisma.eventRequest.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!event) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event not found' })
    }

    if (event.requesterUserId !== userId) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Only event owner can delete this event' })
    }

    await prisma.eventRequest.update({
      where: { id: event.id },
      data: {
        status: 'cancelled',
        deletedAt: new Date(),
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'events.request_deleted',
      entityType: 'event_request',
      entityId: event.id,
      metadata: {},
    })

    return reply.status(204).send()
  })

  app.post<{ Params: { id: string } }>('/requests/:id/interests', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = showInterestSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid interest payload' })
    }

    const event = await prisma.eventRequest.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!event) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event not found' })
    }

    if (event.requesterUserId === userId) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Owners cannot show interest in own event' })
    }

    const interestRows = await prisma.$queryRaw<Array<{
      id: string
      eventRequestId: string
      userId: string
      message: string | null
      createdAt: Date
    }>>`
      INSERT INTO "EventInterest" ("id", "eventRequestId", "userId", "message", "createdAt")
      VALUES (${randomUUID()}, ${event.id}, ${userId}, ${parsed.data.message}, NOW())
      ON CONFLICT ("eventRequestId", "userId")
      DO UPDATE SET "message" = EXCLUDED."message"
      RETURNING "id", "eventRequestId", "userId", "message", "createdAt"
    `

    const interest = interestRows[0]
    if (!interest) {
      return reply.status(500).send({ type: 'InternalError', message: 'Could not persist interest' })
    }

    await prisma.notification.create({
      data: {
        userId: event.requesterUserId,
        type: 'event.interest.new',
        title: 'New interest on your event',
        body: `${event.city}: someone showed interest in your event.`,
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'events.interest_shown',
      entityType: 'event_interest',
      entityId: interest.id,
      metadata: { eventRequestId: event.id },
    })

    return reply.status(201).send(interest)
  })

  app.get<{ Params: { id: string } }>('/requests/:id/interests', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const event = await prisma.eventRequest.findFirst({
      where: { id: request.params.id, deletedAt: null },
    })

    if (!event) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event not found' })
    }

    if (event.requesterUserId !== userId) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Only event owner can view interested users' })
    }

    const interests = await prisma.$queryRaw<Array<{
      id: string
      userId: string
      displayName: string
      avatarUrl: string | null
      message: string | null
      createdAt: Date
    }>>`
      SELECT
        ei."id" as "id",
        u."id" as "userId",
        u."displayName" as "displayName",
        u."avatarUrl" as "avatarUrl",
        ei."message" as "message",
        ei."createdAt" as "createdAt"
      FROM "EventInterest" ei
      JOIN "User" u ON u."id" = ei."userId"
      WHERE ei."eventRequestId" = ${event.id}
      ORDER BY ei."createdAt" DESC
    `

    return reply.send({
      items: interests,
    })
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

      const recipientUserId = eventPlan.requesterUserId === userId
        ? eventPlan.matchedUserId
        : eventPlan.requesterUserId

      await prisma.notification.create({
        data: {
          userId: recipientUserId,
          type: 'event.plan.accepted',
          title: 'Event invite accepted',
          body: 'Your event invite was accepted. You can now coordinate in chat.',
        },
      })
    }

    return reply.send(updated)
  })
}
