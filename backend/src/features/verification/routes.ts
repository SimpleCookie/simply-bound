import type { FastifyInstance } from 'fastify'
import { prisma } from '../../infrastructure/prisma'
import { writeAuditLog } from '../audit/audit-log'
import { requireAuth } from '../common/auth-guards'
import { bankIdStubProvider } from './provider'

export const registerVerificationRoutes = async (app: FastifyInstance): Promise<void> => {
  app.post('/start', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const providerData = await bankIdStubProvider.start({ userId })

    const verification = await prisma.verification.create({
      data: {
        userId,
        provider: bankIdStubProvider.providerKey,
        status: 'pending',
      },
    })

    await writeAuditLog({
      actorUserId: userId,
      action: 'verification.started',
      entityType: 'verification',
      entityId: verification.id,
      metadata: { providerReference: providerData.externalReference },
    })

    return reply.send(verification)
  })

  app.post('/complete-stub', async (request, reply) => {
    const userId = requireAuth(request, reply)
    if (!userId) {
      return
    }

    const latest = await prisma.verification.findFirst({
      where: { userId, status: 'pending' },
      orderBy: { startedAt: 'desc' },
    })

    if (!latest) {
      return reply.status(404).send({ type: 'NotFound', message: 'No pending verification' })
    }

    await prisma.$transaction([
      prisma.verification.update({
        where: { id: latest.id },
        data: { status: 'approved', completedAt: new Date() },
      }),
      prisma.user.update({
        where: { id: userId },
        data: { isVerified: true },
      }),
    ])

    return reply.send({ status: 'approved' })
  })
}
