import type { EntityId, TimestampIso } from './common'

export type VerificationProvider = 'bankid-stub'

export type VerificationStatus = 'pending' | 'approved' | 'rejected'

export type VerificationRecord = {
  readonly id: EntityId
  readonly userId: EntityId
  readonly provider: VerificationProvider
  readonly status: VerificationStatus
  readonly startedAt: TimestampIso
  readonly completedAt: TimestampIso | null
}
