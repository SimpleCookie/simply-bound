import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { prisma } from '../../infrastructure/prisma'
import { requireAuth } from '../common/auth-guards'

const blockSchema = z.object({
  blockedUserId: z.uuid(),
  reason: z.string().max(500).nullable(),
})

const reportUserSchema = z.object({
  reportedUserId: z.uuid(),
  reason: z.string().min(2).max(120),
  details: z.string().max(1000).nullable(),
})

export const registerBlockReportRoutes = async (app: FastifyInstance): Promise<void> => {
  app.post('/blocks', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = blockSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid block payload' })
    }

    if (parsed.data.blockedUserId === userId) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Cannot block self' })
    }

    const block = await prisma.userBlock.upsert({
      where: {
        blockerUserId_blockedUserId: {
          blockerUserId: userId,
          blockedUserId: parsed.data.blockedUserId,
        },
      },
      create: {
        blockerUserId: userId,
        blockedUserId: parsed.data.blockedUserId,
        reason: parsed.data.reason,
      },
      update: {
        reason: parsed.data.reason,
      },
    })

    return reply.status(201).send(block)
  })

  app.post('/reports', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const parsed = reportUserSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid report payload' })
    }

    const report = await prisma.userReport.create({
      data: {
        reporterUserId: userId,
        reportedUserId: parsed.data.reportedUserId,
        reason: parsed.data.reason,
        details: parsed.data.details,
      },
    })

    return reply.status(201).send(report)
  })
}
