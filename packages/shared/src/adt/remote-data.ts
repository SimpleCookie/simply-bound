export type RemoteData<T, E> =
  | { readonly _tag: 'NotAsked' }
  | { readonly _tag: 'Loading' }
  | { readonly _tag: 'Success'; readonly data: T }
  | { readonly _tag: 'Failure'; readonly error: E }

export const notAsked = <T, E>(): RemoteData<T, E> => ({ _tag: 'NotAsked' })

export const loading = <T, E>(): RemoteData<T, E> => ({ _tag: 'Loading' })

export const success = <T, E>(data: T): RemoteData<T, E> => ({ _tag: 'Success', data })

export const failure = <T, E>(error: E): RemoteData<T, E> => ({ _tag: 'Failure', error })
