import type { FastifyInstance } from 'fastify'
import { loginWithGoogleSchema } from '@simply-bound/shared'
import { clearRefreshCookie, readRefreshCookie, setRefreshCookie } from '../../infrastructure/cookies'
import { prisma } from '../../infrastructure/prisma'
import { generateRefreshToken, issueAccessToken } from '../../infrastructure/tokens'
import { writeAuditLog } from '../audit/audit-log'
import { verifyGoogleIdToken } from './google-provider'
import { createSession, revokeByRefreshToken, rotateSession } from './session-store'

export const registerAuthRoutes = async (app: FastifyInstance): Promise<void> => {
  app.post('/google/login', async (request, reply) => {
    const parsed = loginWithGoogleSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ type: 'ValidationError', message: 'Invalid request body' })
    }

    const profile = await verifyGoogleIdToken(parsed.data.idToken)

    const user = await prisma.user.upsert({
      where: { email: profile.email },
      create: {
        email: profile.email,
        displayName: profile.name,
        avatarUrl: profile.picture ?? null,
        googleSub: profile.sub,
      },
      update: {
        displayName: profile.name,
        avatarUrl: profile.picture ?? null,
        googleSub: profile.sub,
      },
    })

    const refreshToken = generateRefreshToken()
    await createSession(user.id, refreshToken)
    setRefreshCookie(reply, refreshToken)

    await writeAuditLog({
      actorUserId: user.id,
      action: 'auth.login_google',
      entityType: 'user',
      entityId: user.id,
      metadata: {},
    })

    return reply.send({
      accessToken: issueAccessToken(user.id),
      user,
    })
  })

  app.post('/refresh', async (request, reply) => {
    const refreshToken = readRefreshCookie(request.cookies)
    if (!refreshToken) {
      return reply.status(401).send({ type: 'Unauthorized', message: 'Missing refresh token' })
    }

    const rotatedToken = generateRefreshToken()
    const userId = await rotateSession(refreshToken, rotatedToken)
    if (!userId) {
      clearRefreshCookie(reply)
      return reply.status(401).send({ type: 'Unauthorized', message: 'Invalid refresh token' })
    }

    setRefreshCookie(reply, rotatedToken)

    return reply.send({ accessToken: issueAccessToken(userId) })
  })

  app.post('/logout', async (request, reply) => {
    const refreshToken = readRefreshCookie(request.cookies)
    if (refreshToken) {
      await revokeByRefreshToken(refreshToken)
      clearRefreshCookie(reply)
    }

    return reply.status(204).send()
  })

  app.get('/me', async (request, reply) => {
    if (!request.authUserId) {
      return reply.status(401).send({ type: 'Unauthorized', message: 'Authentication required' })
    }

    const user = await prisma.user.findFirst({
      where: {
        id: request.authUserId,
        deletedAt: null,
      },
    })

    if (!user) {
      return reply.status(404).send({ type: 'NotFound', message: 'User not found' })
    }

    return reply.send(user)
  })
}
