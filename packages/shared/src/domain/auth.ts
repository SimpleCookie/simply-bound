import type { EntityId, TimestampIso } from './common'

export type AuthProvider = 'google'

export type Session = {
  readonly id: EntityId
  readonly userId: EntityId
  readonly refreshTokenHash: string
  readonly expiresAt: TimestampIso
  readonly rotatedFromSessionId: EntityId | null
  readonly createdAt: TimestampIso
}

export type AuthUser = {
  readonly id: EntityId
  readonly email: string
  readonly displayName: string
  readonly isVerified: boolean
  readonly createdAt: TimestampIso
}

export type LoginResponse = {
  readonly accessToken: string
  readonly user: AuthUser
}
