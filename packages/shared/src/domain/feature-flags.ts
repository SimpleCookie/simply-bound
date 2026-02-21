import type { EntityId, TimestampIso } from './common'

export type FeatureFlag = {
  readonly id: EntityId
  readonly key: string
  readonly enabled: boolean
  readonly description: string | null
  readonly createdAt: TimestampIso
  readonly updatedAt: TimestampIso
}
