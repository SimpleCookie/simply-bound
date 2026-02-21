import type { EntityId, SoftDelete, TimestampIso } from './common'

export type WalkRequestStatus = 'open' | 'matched' | 'cancelled'

export type WalkPlanStatus = 'proposed' | 'accepted' | 'declined' | 'cancelled'

export type WalkRequest = SoftDelete & {
  readonly id: EntityId
  readonly requesterUserId: EntityId
  readonly city: string
  readonly notes: string | null
  readonly requestedAt: TimestampIso
  readonly status: WalkRequestStatus
  readonly createdAt: TimestampIso
}

export type WalkMatch = {
  readonly id: EntityId
  readonly walkRequestId: EntityId
  readonly matchedUserId: EntityId
  readonly createdAt: TimestampIso
}

export type WalkPlan = SoftDelete & {
  readonly id: EntityId
  readonly walkRequestId: EntityId
  readonly requesterUserId: EntityId
  readonly matchedUserId: EntityId
  readonly startsAt: TimestampIso
  readonly meetingPoint: string
  readonly status: WalkPlanStatus
  readonly createdAt: TimestampIso
}
