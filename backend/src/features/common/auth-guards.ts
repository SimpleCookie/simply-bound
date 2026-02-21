import type { FastifyReply, FastifyRequest } from 'fastify'
import { prisma } from '../../infrastructure/prisma'

export const requireAuth = (request: FastifyRequest, reply: FastifyReply): string | null => {
  if (!request.authUserId) {
    void reply.status(401).send({ type: 'Unauthorized', message: 'Authentication required' })
    return null
  }

  return request.authUserId
}

export const requireAdmin = async (
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<string | null> => {
  const userId = requireAuth(request, reply)
  if (!userId) {
    return null
  }

  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
    select: { role: true },
  })

  if (!user || user.role !== 'admin') {
    void reply.status(403).send({ type: 'Forbidden', message: 'Admin required' })
    return null
  }

  return userId
}
