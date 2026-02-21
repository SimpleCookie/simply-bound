import type { EntityId, TimestampIso } from './common'

export type UserBlock = {
  readonly id: EntityId
  readonly blockerUserId: EntityId
  readonly blockedUserId: EntityId
  readonly reason: string | null
  readonly createdAt: TimestampIso
}

export type UserReport = {
  readonly id: EntityId
  readonly reporterUserId: EntityId
  readonly reportedUserId: EntityId
  readonly reason: string
  readonly details: string | null
  readonly createdAt: TimestampIso
}
