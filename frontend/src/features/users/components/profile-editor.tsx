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

const inputClass =
  'w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] transition-colors'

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
    () =>
      photoUrlsText
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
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
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        void updateMutation.mutateAsync()
      }}
    >
      {/* Avatar preview */}
      {avatarUrl && (
        <div className="flex items-center gap-4">
          <img
            src={avatarUrl}
            alt="Avatar preview"
            className="h-20 w-20 rounded-full border-2 border-[var(--color-border)] object-cover"
          />
          <div>
            <p className="text-sm font-medium text-[var(--color-text)]">{displayName || 'Your name'}</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {[ageText, gender, education].filter(Boolean).join(' · ') || 'Add details below'}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Display name
          </label>
          <input
            className={inputClass}
            value={displayName}
            onChange={(e) => { setDisplayName(e.target.value) }}
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Bio
          </label>
          <textarea
            className={`${inputClass} min-h-24 resize-none`}
            value={bio}
            onChange={(e) => { setBio(e.target.value) }}
            placeholder="Tell people about yourself…"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Main photo URL
          </label>
          <input
            className={inputClass}
            value={avatarUrl}
            onChange={(e) => { setAvatarUrl(e.target.value) }}
            placeholder="https://…"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Extra photo URLs
            <span className="ml-1 font-normal normal-case">(one per line)</span>
          </label>
          <textarea
            className={`${inputClass} min-h-20 resize-none`}
            value={photoUrlsText}
            onChange={(e) => { setPhotoUrlsText(e.target.value) }}
            placeholder={'https://…\nhttps://…'}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
              Age
            </label>
            <input
              className={inputClass}
              type="number"
              min={18}
              max={100}
              value={ageText}
              onChange={(e) => { setAgeText(e.target.value) }}
              placeholder="25"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
              Gender
            </label>
            <input
              className={inputClass}
              value={gender}
              onChange={(e) => { setGender(e.target.value) }}
              placeholder="e.g. Woman"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
              Education
            </label>
            <input
              className={inputClass}
              value={education}
              onChange={(e) => { setEducation(e.target.value) }}
              placeholder="e.g. BSc"
            />
          </div>
        </div>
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

      <button
        type="submit"
        className="w-full rounded-xl py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
        style={{ background: 'var(--gradient-brand)' }}
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending ? 'Saving…' : 'Save profile'}
      </button>
    </form>
  )
}

