export type EntityId = string

export type TimestampIso = string

export type SoftDelete = {
  readonly deletedAt: TimestampIso | null
}

export type CursorPage<T> = {
  readonly items: readonly T[]
  readonly nextCursor: string | null
}
