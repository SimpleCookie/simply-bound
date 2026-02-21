import type { EntityId, TimestampIso } from './common'

export type AuditLog = {
  readonly id: EntityId
  readonly actorUserId: EntityId | null
  readonly action: string
  readonly entityType: string
  readonly entityId: EntityId | null
  readonly metadata: Readonly<Record<string, unknown>>
  readonly createdAt: TimestampIso
}
