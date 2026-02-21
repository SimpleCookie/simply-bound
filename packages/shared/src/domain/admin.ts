import type { EntityId, TimestampIso } from './common'

export type AdminAction = {
  readonly id: EntityId
  readonly actorUserId: EntityId
  readonly action: string
  readonly targetType: string
  readonly targetId: EntityId
  readonly createdAt: TimestampIso
}
