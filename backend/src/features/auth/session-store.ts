import dayjs from 'dayjs'
import { prisma } from '../../infrastructure/prisma'
import { hashRefreshToken } from '../../infrastructure/tokens'

export const createSession = async (userId: string, refreshToken: string): Promise<string> => {
  const session = await prisma.session.create({
    data: {
      userId,
      refreshTokenHash: hashRefreshToken(refreshToken),
      expiresAt: dayjs().add(30, 'day').toDate(),
    },
  })

  return session.id
}

export const rotateSession = async (refreshToken: string, newRefreshToken: string): Promise<string | null> => {
  const session = await prisma.session.findFirst({
    where: {
      refreshTokenHash: hashRefreshToken(refreshToken),
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
    },
  })

  if (!session) {
    return null
  }

  await prisma.$transaction([
    prisma.session.update({
      where: { id: session.id },
      data: { revokedAt: new Date() },
    }),
    prisma.session.create({
      data: {
        userId: session.userId,
        refreshTokenHash: hashRefreshToken(newRefreshToken),
        expiresAt: dayjs().add(30, 'day').toDate(),
        rotatedFromSessionId: session.id,
      },
    }),
  ])

  return session.userId
}

export const revokeByRefreshToken = async (refreshToken: string): Promise<void> => {
  await prisma.session.updateMany({
    where: {
      refreshTokenHash: hashRefreshToken(refreshToken),
      revokedAt: null,
    },
    data: { revokedAt: new Date() },
  })
}
