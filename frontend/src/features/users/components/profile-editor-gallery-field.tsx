import { FormFieldLabel } from '@/components/ui/form-field-label'

type ProfileEditorGalleryFieldProps = {
  readonly inputClass: string
  readonly newPhotoUrl: string
  readonly photoUrls: readonly string[]
  readonly uploadError: string | null
  readonly onNewPhotoUrlChange: (value: string) => void
  readonly onAddPhotoUrl: () => void
  readonly onUploadPhoto: (file: File) => Promise<void>
  readonly onRemovePhotoUrlAt: (index: number) => void
}

export const ProfileEditorGalleryField = ({
  inputClass,
  newPhotoUrl,
  photoUrls,
  uploadError,
  onNewPhotoUrlChange,
  onAddPhotoUrl,
  onUploadPhoto,
  onRemovePhotoUrlAt,
}: ProfileEditorGalleryFieldProps) => (
  <div>
    <FormFieldLabel>Photos gallery</FormFieldLabel>

    <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
      <div className="flex gap-2">
        <input
          className={inputClass}
          value={newPhotoUrl}
          onChange={(event) => { onNewPhotoUrlChange(event.target.value) }}
          placeholder="Paste photo URL and add"
        />
        <button
          type="button"
          className="shrink-0 rounded-lg border border-[var(--color-border)] px-3 text-sm"
          onClick={onAddPhotoUrl}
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
            void onUploadPhoto(files[0])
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
                  onRemovePhotoUrlAt(index)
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
)
