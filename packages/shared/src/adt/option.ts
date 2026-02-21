export type Option<T> =
  | { readonly _tag: 'Some'; readonly value: T }
  | { readonly _tag: 'None' }

export const some = <T>(value: T): Option<T> => ({ _tag: 'Some', value })

export const none = <T = never>(): Option<T> => ({ _tag: 'None' })

export const isSome = <T>(option: Option<T>): option is { readonly _tag: 'Some'; readonly value: T } =>
  option._tag === 'Some'

export const isNone = <T>(option: Option<T>): option is { readonly _tag: 'None' } => option._tag === 'None'
