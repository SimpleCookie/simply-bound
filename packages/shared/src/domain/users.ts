import type { EntityId, SoftDelete, TimestampIso } from './common'

export type UserRole = 'member' | 'admin'

export type User = SoftDelete & {
  readonly id: EntityId
  readonly email: string
  readonly displayName: string
  readonly avatarUrl: string | null
  readonly photoUrls: readonly string[]
  readonly role: UserRole
  readonly bio: string | null
  readonly age: number | null
  readonly gender: string | null
  readonly education: string | null
  readonly createdAt: TimestampIso
  readonly updatedAt: TimestampIso
}

export type PublicUserProfile = {
  readonly id: EntityId
  readonly displayName: string
  readonly avatarUrl: string | null
  readonly photoUrls: readonly string[]
  readonly bio: string | null
  readonly age: number | null
  readonly gender: string | null
  readonly education: string | null
}
