import type { FastifyInstance } from 'fastify'
import { cursorQuerySchema, reportMessageSchema, sendMessageSchema } from '@simply-bound/shared'
import { prisma } from '../../infrastructure/prisma'
import { decodeCursor, encodeCursor } from '../../lib/cursor'
import { requireAuth } from '../common/auth-guards'

const isParticipant = (eventPlan: { requesterUserId: string; matchedUserId: string }, userId: string): boolean =>
  eventPlan.requesterUserId === userId || eventPlan.matchedUserId === userId

export const registerMessagingRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get<{ Params: { eventPlanId: string } }>('/conversations/:eventPlanId', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const eventPlan = await prisma.eventPlan.findFirst({ where: { id: request.params.eventPlanId, deletedAt: null } })
    if (!eventPlan) {
      return reply.status(404).send({ type: 'NotFound', message: 'Event plan not found' })
    }

    if (!isParticipant(eventPlan, userId)) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Not a participant' })
    }

    if (eventPlan.status !== 'accepted') {
      return reply.status(403).send({ type: 'Forbidden', message: 'Messaging unlocked only after accepted event plan' })
    }

    const conversation = await prisma.conversation.upsert({
      where: { eventPlanId: eventPlan.id },
      create: { eventPlanId: eventPlan.id },
      update: {},
    })

    return reply.send(conversation)
  })

  app.get<{ Params: { conversationId: string } }>('/conversations/:conversationId/messages', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = cursorQuerySchema.parse(request.query)
    const cursor = parsed.cursor ? decodeCursor(parsed.cursor) : null

    const conversation = await prisma.conversation.findFirst({
      where: { id: request.params.conversationId },
      include: { eventPlan: true },
    })

    if (!conversation || !isParticipant(conversation.eventPlan, userId)) {
      return reply.status(404).send({ type: 'NotFound', message: 'Conversation not found' })
    }

    const rows = await prisma.message.findMany({
      where: { conversationId: conversation.id },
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

    return reply.send({
      items,
      nextCursor: hasNext && last ? encodeCursor(last.createdAt, last.id) : null,
    })
  })

  app.post<{ Params: { conversationId: string } }>('/conversations/:conversationId/messages', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = sendMessageSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid message payload' })
    }

    const conversation = await prisma.conversation.findFirst({
      where: { id: request.params.conversationId },
      include: { eventPlan: true },
    })

    if (!conversation || !isParticipant(conversation.eventPlan, userId)) {
      return reply.status(404).send({ type: 'NotFound', message: 'Conversation not found' })
    }

    if (conversation.eventPlan.status !== 'accepted') {
      return reply.status(403).send({ type: 'Forbidden', message: 'Event plan must be accepted before messaging' })
    }

    const otherUserId =
      conversation.eventPlan.requesterUserId === userId
        ? conversation.eventPlan.matchedUserId
        : conversation.eventPlan.requesterUserId

    const blocked = await prisma.userBlock.findFirst({
      where: {
        OR: [
          { blockerUserId: userId, blockedUserId: otherUserId },
          { blockerUserId: otherUserId, blockedUserId: userId },
        ],
      },
    })

    if (blocked) {
      return reply.status(403).send({ type: 'Forbidden', message: 'Messaging disabled due to block' })
    }

    const message = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        senderUserId: userId,
        content: parsed.data.content,
      },
    })

    return reply.status(201).send(message)
  })

  app.post<{ Params: { messageId: string } }>('/messages/:messageId/reports', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = reportMessageSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid report payload' })
    }

    const message = await prisma.message.findFirst({ where: { id: request.params.messageId } })
    if (!message) {
      return reply.status(404).send({ type: 'NotFound', message: 'Message not found' })
    }

    const report = await prisma.messageReport.create({
      data: {
        messageId: message.id,
        reporterUserId: userId,
        reason: parsed.data.reason,
        details: parsed.data.details,
      },
    })

    return reply.status(201).send(report)
  })
}
