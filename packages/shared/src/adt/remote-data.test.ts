import { describe, expect, it } from 'vitest'
import { failure, loading, notAsked, success, type RemoteData } from './remote-data'
import { assertNever } from '../utils/assert-never'

const toLabel = (value: RemoteData<string, string>): string => {
  switch (value._tag) {
    case 'NotAsked':
      return 'idle'
    case 'Loading':
      return 'loading'
    case 'Success':
      return value.data
    case 'Failure':
      return value.error
    default:
      return assertNever(value, 'remote-data-test')
  }
}

describe('RemoteData', () => {
  it('covers all variants exhaustively', () => {
    expect(toLabel(notAsked())).toBe('idle')
    expect(toLabel(loading())).toBe('loading')
    expect(toLabel(success('ok'))).toBe('ok')
    expect(toLabel(failure('error'))).toBe('error')
  })
})
