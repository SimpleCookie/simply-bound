import type { EventType } from '@simply-bound/shared'

type EventDetailEditState = {
  readonly editEventType: EventType
  readonly editCity: string
  readonly editNotes: string
  readonly editRequestedAt: string
  readonly isEditing: boolean
}

type EventDetailEditAction =
  | {
    readonly type: 'hydrateFromEvent'
    readonly value: {
      readonly eventType: EventType
      readonly city: string
      readonly notes: string
      readonly requestedAt: string
    }
  }
  | { readonly type: 'setEditEventType'; readonly value: EventType }
  | { readonly type: 'setEditCity'; readonly value: string }
  | { readonly type: 'setEditNotes'; readonly value: string }
  | { readonly type: 'setEditRequestedAt'; readonly value: string }
  | { readonly type: 'startEditing' }
  | { readonly type: 'stopEditing' }

export const defaultEventDetailEditState: EventDetailEditState = {
  editEventType: 'walk',
  editCity: '',
  editNotes: '',
  editRequestedAt: '',
  isEditing: false,
}

export const eventDetailEditReducer = (
  state: EventDetailEditState,
  action: EventDetailEditAction,
): EventDetailEditState => {
  switch (action.type) {
    case 'hydrateFromEvent':
      return {
        ...state,
        editEventType: action.value.eventType,
        editCity: action.value.city,
        editNotes: action.value.notes,
        editRequestedAt: action.value.requestedAt,
      }
    case 'setEditEventType':
      return { ...state, editEventType: action.value }
    case 'setEditCity':
      return { ...state, editCity: action.value }
    case 'setEditNotes':
      return { ...state, editNotes: action.value }
    case 'setEditRequestedAt':
      return { ...state, editRequestedAt: action.value }
    case 'startEditing':
      return { ...state, isEditing: true }
    case 'stopEditing':
      return { ...state, isEditing: false }
    default:
      return state
  }
}

export type { EventDetailEditAction, EventDetailEditState }
