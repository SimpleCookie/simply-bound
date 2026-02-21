import type { EntityId, TimestampIso } from './common'

export type NotificationType = 'walk_matched' | 'walk_plan_accepted' | 'new_message' | 'system'

export type Notification = {
  readonly id: EntityId
  readonly userId: EntityId
  readonly type: NotificationType
  readonly title: string
  readonly body: string
  readonly readAt: TimestampIso | null
  readonly createdAt: TimestampIso
}
