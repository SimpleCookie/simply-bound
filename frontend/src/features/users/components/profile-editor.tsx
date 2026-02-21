import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { User } from '@simply-bound/shared'
import { useMemo, useState } from 'react'
import { apiClient } from '@/app/api/client'

type ProfileEditorProps = {
  readonly user: User
}

const toNullable = (value: string): string | null => {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

export const ProfileEditor = ({ user }: ProfileEditorProps) => {
  const queryClient = useQueryClient()

  const [displayName, setDisplayName] = useState(user.displayName)
  const [bio, setBio] = useState(user.bio ?? '')
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl ?? '')
  const [photoUrlsText, setPhotoUrlsText] = useState((user.photoUrls ?? []).join('\n'))
  const [ageText, setAgeText] = useState(user.age ? String(user.age) : '')
  const [gender, setGender] = useState(user.gender ?? '')
  const [education, setEducation] = useState(user.education ?? '')

  const parsedPhotoUrls = useMemo(
    () => photoUrlsText.split('\n').map((line) => line.trim()).filter((line) => line.length > 0),
    [photoUrlsText],
  )

  const updateMutation = useMutation({
    mutationFn: () => {
      const parsedAge = ageText.trim().length > 0 ? Number(ageText) : null

      return apiClient.users.updateMe({
        displayName: displayName.trim(),
        bio: toNullable(bio),
        avatarUrl: toNullable(avatarUrl),
        photoUrls: parsedPhotoUrls,
        age: Number.isNaN(parsedAge) ? null : parsedAge,
        gender: toNullable(gender),
        education: toNullable(education),
      })
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
      void queryClient.invalidateQueries({ queryKey: ['users', 'list'] })
    },
  })

  return (
    <form
      className="mt-4 grid gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        void updateMutation.mutateAsync()
      }}
    >
      <h3 className="text-base font-semibold text-[var(--color-text)]">Edit profile</h3>

      <input
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        value={displayName}
        onChange={(event) => {
          setDisplayName(event.target.value)
        }}
        placeholder="Display name"
      />

      <textarea
        className="min-h-20 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        value={bio}
        onChange={(event) => {
          setBio(event.target.value)
        }}
        placeholder="Short bio"
      />

      <input
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        value={avatarUrl}
        onChange={(event) => {
          setAvatarUrl(event.target.value)
        }}
        placeholder="Main profile photo URL"
      />

      <textarea
        className="min-h-20 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        value={photoUrlsText}
        onChange={(event) => {
          setPhotoUrlsText(event.target.value)
        }}
        placeholder="Additional photo URLs (one per line, e.g. dog photo links)"
      />

      <div className="grid gap-3 md:grid-cols-3">
        <input
          className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          type="number"
          min={18}
          max={100}
          value={ageText}
          onChange={(event) => {
            setAgeText(event.target.value)
          }}
          placeholder="Age"
        />

        <input
          className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          value={gender}
          onChange={(event) => {
            setGender(event.target.value)
          }}
          placeholder="Gender"
        />

        <input
          className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          value={education}
          onChange={(event) => {
            setEducation(event.target.value)
          }}
          placeholder="Education"
        />
      </div>

      <button
        type="submit"
        className="w-fit rounded-md bg-[var(--color-accent)] px-4 py-2 text-white disabled:opacity-60"
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending ? 'Saving...' : 'Save profile'}
      </button>

      {updateMutation.isError && (
        <p className="text-sm text-[var(--color-danger)]">Profile update failed. Check URL fields and age.</p>
      )}
      {updateMutation.isSuccess && <p className="text-sm text-[var(--color-text-muted)]">Profile saved.</p>}
    </form>
  )
}
