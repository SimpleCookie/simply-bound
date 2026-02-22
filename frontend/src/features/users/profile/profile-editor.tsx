import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { User } from '@simply-bound/shared'
import { useMemo, useReducer } from 'react'
import { apiClient } from '@/app/api/client'
import { PrimaryGradientButton } from '@/components/ui/primary-gradient-button'
import { ProfileEditorAvatarPreview } from './profile-editor-avatar-preview'
import { ProfileEditorBasicFields } from './profile-editor-basic-fields'
import { ProfileEditorDemographicsFields } from './profile-editor-demographics-fields'
import { ProfileEditorGalleryField } from './profile-editor-gallery-field'
import { createProfileEditorInitialState, profileEditorReducer } from './profile-editor-reducer'

type ProfileEditorProps = {
  readonly user: User
}

const toNullable = (value: string): string | null => {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

const inputClass =
  'w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] transition-colors'

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result === 'string') {
        resolve(result)
      } else {
        reject(new Error('Failed to read file'))
      }
    }
    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }
    reader.readAsDataURL(file)
  })

export const ProfileEditor = ({ user }: ProfileEditorProps) => {
  const queryClient = useQueryClient()

  const [formState, formDispatch] = useReducer(profileEditorReducer, user, createProfileEditorInitialState)

  const parsedPhotoUrls = useMemo(() => formState.photoUrls.filter((url) => url.trim().length > 0), [formState.photoUrls])

  const updateMutation = useMutation({
    mutationFn: () => {
      const parsedAge = formState.ageText.trim().length > 0 ? Number(formState.ageText) : null

      return apiClient.users.updateMe({
        displayName: formState.displayName.trim(),
        bio: toNullable(formState.bio),
        avatarUrl: toNullable(formState.avatarUrl),
        photoUrls: parsedPhotoUrls,
        age: Number.isNaN(parsedAge) ? null : parsedAge,
        gender: toNullable(formState.gender),
        education: toNullable(formState.education),
      })
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
      void queryClient.invalidateQueries({ queryKey: ['users', 'list'] })
    },
  })

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        void updateMutation.mutateAsync()
      }}
    >
      {/* Avatar preview */}
      <ProfileEditorAvatarPreview
        avatarUrl={formState.avatarUrl}
        displayName={formState.displayName}
        ageText={formState.ageText}
        gender={formState.gender}
        education={formState.education}
      />

      <div className="grid gap-3">
        <ProfileEditorBasicFields
          inputClass={inputClass}
          displayName={formState.displayName}
          bio={formState.bio}
          onDisplayNameChange={(value) => { formDispatch({ type: 'setDisplayName', value }) }}
          onBioChange={(value) => { formDispatch({ type: 'setBio', value }) }}
        />

        <ProfileEditorGalleryField
          inputClass={inputClass}
          newPhotoUrl={formState.newPhotoUrl}
          photoUrls={formState.photoUrls}
          avatarUrl={formState.avatarUrl}
          uploadError={formState.uploadError}
          onNewPhotoUrlChange={(value) => { formDispatch({ type: 'setNewPhotoUrl', value }) }}
          onAddPhotoUrl={() => {
            const trimmed = formState.newPhotoUrl.trim()
            if (!trimmed) {
              return
            }
            formDispatch({ type: 'appendPhotoUrl', value: trimmed })
            if (!formState.avatarUrl) {
              formDispatch({ type: 'setAvatarUrl', value: trimmed })
            }
            formDispatch({ type: 'setNewPhotoUrl', value: '' })
          }}
          onUploadPhoto={async (file) => {
            try {
              const dataUrl = await readFileAsDataUrl(file)
              formDispatch({ type: 'setUploadError', value: null })
              formDispatch({ type: 'appendPhotoUrl', value: dataUrl })
              if (!formState.avatarUrl) {
                formDispatch({ type: 'setAvatarUrl', value: dataUrl })
              }
            } catch {
              formDispatch({ type: 'setUploadError', value: 'Could not upload image' })
            }
          }}
          onSetAvatarUrl={(value) => { formDispatch({ type: 'setAvatarUrl', value }) }}
          onRemovePhotoUrlAt={(index) => {
            const removingUrl = formState.photoUrls[index]
            if (removingUrl && formState.avatarUrl === removingUrl) {
              const remainingPhotoUrls = formState.photoUrls.filter((_, itemIndex) => itemIndex !== index)
              formDispatch({ type: 'setAvatarUrl', value: remainingPhotoUrls[0] ?? '' })
            }
            formDispatch({ type: 'removePhotoUrlAt', value: index })
          }}
        />

        <ProfileEditorDemographicsFields
          inputClass={inputClass}
          ageText={formState.ageText}
          gender={formState.gender}
          education={formState.education}
          onAgeTextChange={(value) => { formDispatch({ type: 'setAgeText', value }) }}
          onGenderChange={(value) => { formDispatch({ type: 'setGender', value }) }}
          onEducationChange={(value) => { formDispatch({ type: 'setEducation', value }) }}
        />
      </div>

      {updateMutation.isError && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-[var(--color-danger)]">
          Profile update failed — check URL fields and age range.
        </p>
      )}

      {updateMutation.isSuccess && (
        <p className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--color-success)]"
          style={{ background: 'rgba(22,163,74,0.08)' }}
        >
          ✓ Profile saved
        </p>
      )}

      <PrimaryGradientButton type="submit" disabled={updateMutation.isPending}>
        {updateMutation.isPending ? 'Saving…' : 'Save profile'}
      </PrimaryGradientButton>
    </form>
  )
}

