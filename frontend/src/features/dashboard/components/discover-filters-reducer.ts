export type DiscoverGenderFilter = 'all' | 'woman' | 'man' | 'non-binary'

export type DiscoverFiltersState = {
  readonly minAge: string
  readonly maxAge: string
  readonly gender: DiscoverGenderFilter
  readonly educationRequired: boolean
}

export type DiscoverFiltersAction =
  | { readonly type: 'setMinAge'; readonly value: string }
  | { readonly type: 'setMaxAge'; readonly value: string }
  | { readonly type: 'setGender'; readonly value: DiscoverGenderFilter }
  | { readonly type: 'setEducationRequired'; readonly value: boolean }
  | { readonly type: 'reset' }

export const defaultDiscoverFiltersState: DiscoverFiltersState = {
  minAge: '18',
  maxAge: '60',
  gender: 'all',
  educationRequired: false,
}

export const discoverFiltersReducer = (
  state: DiscoverFiltersState,
  action: DiscoverFiltersAction,
): DiscoverFiltersState => {
  switch (action.type) {
    case 'setMinAge':
      return { ...state, minAge: action.value }
    case 'setMaxAge':
      return { ...state, maxAge: action.value }
    case 'setGender':
      return { ...state, gender: action.value }
    case 'setEducationRequired':
      return { ...state, educationRequired: action.value }
    case 'reset':
      return defaultDiscoverFiltersState
    default:
      return state
  }
}
