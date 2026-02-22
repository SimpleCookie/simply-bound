import { FormFieldLabel } from '@/components/ui/form-field-label'

type ProfileEditorBasicFieldsProps = {
  readonly inputClass: string
  readonly displayName: string
  readonly bio: string
  readonly avatarUrl: string
  readonly onDisplayNameChange: (value: string) => void
  readonly onBioChange: (value: string) => void
  readonly onAvatarUrlChange: (value: string) => void
}

export const ProfileEditorBasicFields = ({
  inputClass,
  displayName,
  bio,
  avatarUrl,
  onDisplayNameChange,
  onBioChange,
  onAvatarUrlChange,
}: ProfileEditorBasicFieldsProps) => (
  <>
    <div>
      <FormFieldLabel>Display name</FormFieldLabel>
      <input
        className={inputClass}
        value={displayName}
        onChange={(event) => { onDisplayNameChange(event.target.value) }}
        placeholder="Your name"
      />
    </div>

    <div>
      <FormFieldLabel>Bio</FormFieldLabel>
      <textarea
        className={`${inputClass} min-h-24 resize-none`}
        value={bio}
        onChange={(event) => { onBioChange(event.target.value) }}
        placeholder="Tell people about yourself…"
      />
    </div>

    <div>
      <FormFieldLabel>Main photo URL</FormFieldLabel>
      <input
        className={inputClass}
        value={avatarUrl}
        onChange={(event) => { onAvatarUrlChange(event.target.value) }}
        placeholder="https://…"
      />
    </div>
  </>
)
