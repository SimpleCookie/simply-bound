import type { EventType } from '@simply-bound/shared'

const formatToday = (): string => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export type EventNewFormState = {
  readonly eventType: EventType
  readonly city: string
  readonly date: string
  readonly startTime: string
  readonly endTime: string
  readonly notes: string
}

export type EventNewFormAction =
  | { readonly type: 'setEventType'; readonly value: EventType }
  | { readonly type: 'setCity'; readonly value: string }
  | { readonly type: 'setDate'; readonly value: string }
  | { readonly type: 'setStartTime'; readonly value: string }
  | { readonly type: 'setEndTime'; readonly value: string }
  | { readonly type: 'setNotes'; readonly value: string }

export const defaultEventNewFormState: EventNewFormState = {
  eventType: 'walk',
  city: '',
  date: formatToday(),
  startTime: '',
  endTime: '',
  notes: '',
}

export const eventNewFormReducer = (
  state: EventNewFormState,
  action: EventNewFormAction,
): EventNewFormState => {
  switch (action.type) {
    case 'setEventType':
      return { ...state, eventType: action.value }
    case 'setCity':
      return { ...state, city: action.value }
    case 'setDate':
      return { ...state, date: action.value }
    case 'setStartTime':
      return { ...state, startTime: action.value }
    case 'setEndTime':
      return { ...state, endTime: action.value }
    case 'setNotes':
      return { ...state, notes: action.value }
    default:
      return state
  }
}
