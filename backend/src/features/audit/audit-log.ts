import { prisma } from '../../infrastructure/prisma'
import type { Prisma } from '@prisma/client'

type AuditInput = {
  readonly actorUserId: string | null
  readonly action: string
  readonly entityType: string
  readonly entityId: string | null
  readonly metadata: Readonly<Record<string, unknown>>
}

export const writeAuditLog = async (input: AuditInput): Promise<void> => {
  await prisma.auditLog.create({
    data: {
      actorUserId: input.actorUserId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      metadata: input.metadata as Prisma.InputJsonValue,
    },
  })
}
