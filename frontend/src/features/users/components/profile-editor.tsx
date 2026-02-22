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

  const [displayName, setDisplayName] = useState(user.displayName)
  const [bio, setBio] = useState(user.bio ?? '')
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl ?? '')
  const [photoUrls, setPhotoUrls] = useState<string[]>([...(user.photoUrls ?? [])])
  const [newPhotoUrl, setNewPhotoUrl] = useState('')
  const [ageText, setAgeText] = useState(user.age ? String(user.age) : '')
  const [gender, setGender] = useState(user.gender ?? '')
  const [education, setEducation] = useState(user.education ?? '')
  const [uploadError, setUploadError] = useState<string | null>(null)

  const parsedPhotoUrls = useMemo(() => photoUrls.filter((url) => url.trim().length > 0), [photoUrls])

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
            Photos gallery
          </label>

          <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
            <div className="flex gap-2">
              <input
                className={inputClass}
                value={newPhotoUrl}
                onChange={(e) => { setNewPhotoUrl(e.target.value) }}
                placeholder="Paste photo URL and add"
              />
              <button
                type="button"
                className="shrink-0 rounded-lg border border-[var(--color-border)] px-3 text-sm"
                onClick={() => {
                  const trimmed = newPhotoUrl.trim()
                  if (!trimmed) {
                    return
                  }
                  setPhotoUrls((prev) => [...prev, trimmed])
                  setNewPhotoUrl('')
                }}
              >
                Add
              </button>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const files = event.target.files
                  if (!files || files.length === 0) {
                    return
                  }
                  const file = files[0]
                  void readFileAsDataUrl(file)
                    .then((dataUrl) => {
                      setUploadError(null)
                      setPhotoUrls((prev) => [...prev, dataUrl])
                    })
                    .catch(() => {
                      setUploadError('Could not upload image')
                    })
                }}
              />
              <span className="text-xs text-[var(--color-text-muted)]">Upload from device</span>
            </div>

            {uploadError && (
              <p className="text-xs text-[var(--color-danger)]">{uploadError}</p>
            )}

            {photoUrls.length > 0 ? (
              <ul className="grid grid-cols-3 gap-2">
                {photoUrls.map((url, index) => (
                  <li key={`${url.slice(0, 32)}-${String(index)}`} className="relative overflow-hidden rounded-lg border border-[var(--color-border)]">
                    <img
                      src={url}
                      alt={`Photo ${String(index + 1)}`}
                      className="h-24 w-full object-cover"
                    />
                    <button
                      type="button"
                      className="absolute right-1 top-1 rounded bg-black/60 px-2 py-1 text-[10px] text-white"
                      onClick={() => {
                        setPhotoUrls((prev) => prev.filter((_, i) => i !== index))
                      }}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--color-text-muted)]">No gallery photos yet</p>
            )}
          </div>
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

