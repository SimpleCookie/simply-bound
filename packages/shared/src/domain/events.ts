import type { EntityId, SoftDelete, TimestampIso } from './common'

export type EventType = 'walk' | 'group_walk' | 'dog_sitting'

export type EventRequestStatus = 'open' | 'matched' | 'cancelled'

export type EventPlanStatus = 'proposed' | 'accepted' | 'declined' | 'cancelled'

export type EventRequest = SoftDelete & {
  readonly id: EntityId
  readonly requesterUserId: EntityId
  readonly eventType: EventType
  readonly city: string
  readonly notes: string | null
  readonly requestedAt: TimestampIso
  readonly status: EventRequestStatus
  readonly createdAt: TimestampIso
}

export type EventMatch = {
  readonly id: EntityId
  readonly eventRequestId: EntityId
  readonly matchedUserId: EntityId
  readonly createdAt: TimestampIso
}

export type EventPlan = SoftDelete & {
  readonly id: EntityId
  readonly eventRequestId: EntityId
  readonly requesterUserId: EntityId
  readonly matchedUserId: EntityId
  readonly startsAt: TimestampIso
  readonly meetingPoint: string
  readonly status: EventPlanStatus
  readonly createdAt: TimestampIso
}

export type EventInterest = {
  readonly id: EntityId
  readonly eventRequestId: EntityId
  readonly userId: EntityId
  readonly message: string | null
  readonly createdAt: TimestampIso
}

export type EventInterestedUser = {
  readonly id: EntityId
  readonly userId: EntityId
  readonly displayName: string
  readonly avatarUrl: string | null
  readonly message: string | null
  readonly createdAt: TimestampIso
}

export type EventRequestDetail = EventRequest & {
  readonly isOwner: boolean
  readonly hasShownInterest: boolean
  readonly interestsCount: number
}
