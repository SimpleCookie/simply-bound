export type Result<T, E> =
  | { readonly _tag: 'Ok'; readonly value: T }
  | { readonly _tag: 'Err'; readonly error: E }

export const ok = <T>(value: T): Result<T, never> => ({ _tag: 'Ok', value })

export const err = <E>(error: E): Result<never, E> => ({ _tag: 'Err', error })

export const isOk = <T, E>(result: Result<T, E>): result is { readonly _tag: 'Ok'; readonly value: T } =>
  result._tag === 'Ok'

export const isErr = <T, E>(result: Result<T, E>): result is { readonly _tag: 'Err'; readonly error: E } =>
  result._tag === 'Err'
