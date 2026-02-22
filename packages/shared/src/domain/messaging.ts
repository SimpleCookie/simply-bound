import type { EntityId, TimestampIso } from './common'

export type Conversation = {
  readonly id: EntityId
  readonly eventPlanId: EntityId
  readonly createdAt: TimestampIso
}

export type Message = {
  readonly id: EntityId
  readonly conversationId: EntityId
  readonly senderUserId: EntityId
  readonly content: string
  readonly createdAt: TimestampIso
}

export type MessageReportReason = 'abuse' | 'spam' | 'harassment' | 'other'

export type MessageReport = {
  readonly id: EntityId
  readonly messageId: EntityId
  readonly reporterUserId: EntityId
  readonly reason: MessageReportReason
  readonly details: string | null
  readonly createdAt: TimestampIso
}
