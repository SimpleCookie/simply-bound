import type { PublicUserProfile } from '@simply-bound/shared'

type UserItemProps = {
  readonly user: PublicUserProfile
}

export const UserItem = ({ user }: UserItemProps) => (
  <li className="rounded-md border border-[var(--color-border)] p-3">
    <p className="font-medium text-[var(--color-text)]">{user.displayName}</p>
    <div className="mt-2 grid gap-2">
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={`${user.displayName} profile`}
          className="h-28 w-28 rounded-md border border-[var(--color-border)] object-cover"
          loading="lazy"
        />
      ) : (
        <p className="text-xs text-[var(--color-text-muted)]">No main photo</p>
      )}

      {user.photoUrls.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {user.photoUrls.map((photoUrl, index) => (
            <img
              key={`${user.id}-photo-${String(index)}`}
              src={photoUrl}
              alt={`${user.displayName} photo ${String(index + 1)}`}
              className="h-16 w-16 rounded-md border border-[var(--color-border)] object-cover"
              loading="lazy"
            />
          ))}
        </div>
      )}
    </div>

    <p className="text-xs text-[var(--color-text-muted)]">
      {[user.age ? `${String(user.age)} yrs` : null, user.gender, user.education]
        .filter((entry): entry is string => Boolean(entry))
        .join(' · ') || 'No extra profile details'}
    </p>
    <p className="text-sm text-[var(--color-text-muted)]">{user.bio ?? 'No bio'}</p>
  </li>
)
