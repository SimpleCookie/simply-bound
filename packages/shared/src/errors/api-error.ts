export type ApiError =
  | {
    readonly type: 'ValidationError'
    readonly message: string
    readonly fieldErrors?: Readonly<Record<string, readonly string[]>>
  }
  | {
    readonly type: 'Unauthorized'
    readonly message: string
  }
  | {
    readonly type: 'Forbidden'
    readonly message: string
  }
  | {
    readonly type: 'NotFound'
    readonly message: string
  }
  | {
    readonly type: 'RateLimited'
    readonly message: string
    readonly retryAfterSeconds?: number
  }
  | {
    readonly type: 'Conflict'
    readonly message: string
  }
  | {
    readonly type: 'Unknown'
    readonly message: string
    readonly requestId?: string
  }
