import type { User } from '@simply-bound/shared'

type ProfileEditorState = {
  readonly displayName: string
  readonly bio: string
  readonly avatarUrl: string
  readonly photoUrls: readonly string[]
  readonly newPhotoUrl: string
  readonly ageText: string
  readonly gender: string
  readonly education: string
  readonly uploadError: string | null
}

type ProfileEditorAction =
  | { readonly type: 'setDisplayName'; readonly value: string }
  | { readonly type: 'setBio'; readonly value: string }
  | { readonly type: 'setAvatarUrl'; readonly value: string }
  | { readonly type: 'setNewPhotoUrl'; readonly value: string }
  | { readonly type: 'setAgeText'; readonly value: string }
  | { readonly type: 'setGender'; readonly value: string }
  | { readonly type: 'setEducation'; readonly value: string }
  | { readonly type: 'appendPhotoUrl'; readonly value: string }
  | { readonly type: 'removePhotoUrlAt'; readonly value: number }
  | { readonly type: 'setUploadError'; readonly value: string | null }

export const createProfileEditorInitialState = (user: User): ProfileEditorState => ({
  displayName: user.displayName,
  bio: user.bio ?? '',
  avatarUrl: user.avatarUrl ?? '',
  photoUrls: [...(user.photoUrls ?? [])],
  newPhotoUrl: '',
  ageText: user.age ? String(user.age) : '',
  gender: user.gender ?? '',
  education: user.education ?? '',
  uploadError: null,
})

export const profileEditorReducer = (
  state: ProfileEditorState,
  action: ProfileEditorAction,
): ProfileEditorState => {
  switch (action.type) {
    case 'setDisplayName':
      return { ...state, displayName: action.value }
    case 'setBio':
      return { ...state, bio: action.value }
    case 'setAvatarUrl':
      return { ...state, avatarUrl: action.value }
    case 'setNewPhotoUrl':
      return { ...state, newPhotoUrl: action.value }
    case 'setAgeText':
      return { ...state, ageText: action.value }
    case 'setGender':
      return { ...state, gender: action.value }
    case 'setEducation':
      return { ...state, education: action.value }
    case 'appendPhotoUrl':
      return { ...state, photoUrls: [...state.photoUrls, action.value] }
    case 'removePhotoUrlAt':
      return { ...state, photoUrls: state.photoUrls.filter((_, index) => index !== action.value) }
    case 'setUploadError':
      return { ...state, uploadError: action.value }
    default:
      return state
  }
}

export type { ProfileEditorAction, ProfileEditorState }
