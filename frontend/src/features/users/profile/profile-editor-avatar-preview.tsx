type ProfileEditorAvatarPreviewProps = {
  readonly avatarUrl: string
  readonly displayName: string
  readonly ageText: string
  readonly gender: string
  readonly education: string
}

export const ProfileEditorAvatarPreview = ({
  avatarUrl,
  displayName,
  ageText,
  gender,
  education,
}: ProfileEditorAvatarPreviewProps) => {
  if (!avatarUrl) {
    return null
  }

  return (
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
  )
}
