import { useId } from 'react'
import { FormFieldLabel } from '@/components/ui/form-field-label'

type ProfileEditorGalleryFieldProps = {
  readonly photoUrls: readonly string[]
  readonly avatarUrl: string
  readonly uploadError: string | null
  readonly onUploadPhotos: (files: readonly File[]) => Promise<void>
  readonly onSetAvatarUrl: (value: string) => void
  readonly onRemovePhotoUrlAt: (index: number) => void
}

export const ProfileEditorGalleryField = ({
  photoUrls,
  avatarUrl,
  uploadError,
  onUploadPhotos,
  onSetAvatarUrl,
  onRemovePhotoUrlAt,
}: ProfileEditorGalleryFieldProps) => {
  const fileInputId = useId()

  return (
    <div>
      <FormFieldLabel>Photos gallery</FormFieldLabel>

      <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
        <div className="rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
          <input
            id={fileInputId}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(event) => {
              const files = event.target.files
              if (!files || files.length === 0) {
                return
              }
              void onUploadPhotos(Array.from(files))
              event.currentTarget.value = ''
            }}
          />
          <label
            htmlFor={fileInputId}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
          >
            Upload photos
          </label>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">Choose one or more photos from your device</p>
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
                {avatarUrl === url && (
                  <span className="absolute left-1 top-1 rounded bg-[var(--color-accent)] px-2 py-1 text-[10px] font-medium text-white">
                    Main
                  </span>
                )}
                <button
                  type="button"
                  className="absolute right-1 top-1 rounded bg-black/60 px-2 py-1 text-[10px] text-white"
                  onClick={() => {
                    onRemovePhotoUrlAt(index)
                  }}
                >
                  Remove
                </button>
                {avatarUrl !== url && (
                  <button
                    type="button"
                    className="absolute bottom-1 left-1 rounded bg-black/60 px-2 py-1 text-[10px] text-white"
                    onClick={() => {
                      onSetAvatarUrl(url)
                    }}
                  >
                    Set as main
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-[var(--color-text-muted)]">No gallery photos yet</p>
        )}
      </div>
    </div>
  )
}
