import type { PublicUserProfile } from '@simply-bound/shared'

type UserItemProps = {
  readonly user: PublicUserProfile
  readonly onViewProfile?: (userId: string) => void
}

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&q=75'

export const UserItem = ({ user, onViewProfile }: UserItemProps) => {
  const details = [user.age ? `${String(user.age)}` : null, user.gender]
    .filter((d): d is string => Boolean(d))

  const isClickable = Boolean(onViewProfile)

  return (
    <li
      className={`group relative overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-sm transition-shadow hover:shadow-md ${isClickable ? 'cursor-pointer' : ''}`}
      onClick={() => {
        onViewProfile?.(user.id)
      }}
    >
      {/* Photo */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--color-border)]">
        <img
          src={user.avatarUrl ?? PLACEHOLDER_IMG}
          alt={user.displayName}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 p-3"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)' }}
        >
          <p className="text-sm font-semibold leading-tight text-white">
            {user.displayName}
            {user.age ? `, ${String(user.age)}` : ''}
          </p>
          {details.length > 0 && (
            <p className="text-xs text-white/75">{details.join(' · ')}</p>
          )}
        </div>
      </div>

      {/* Bio strip */}
      {user.bio && (
        <div className="px-3 py-2">
          <p className="line-clamp-2 text-xs text-[var(--color-text-muted)]">{user.bio}</p>
        </div>
      )}

      {/* Extra photos row */}
      {user.photoUrls.length > 0 && (
        <div className="flex gap-1 px-3 pb-3">
          {user.photoUrls.slice(0, 3).map((url, i) => (
            <img
              key={`${user.id}-p-${String(i)}`}
              src={url}
              alt={`${user.displayName} extra ${String(i + 1)}`}
              className="h-10 w-10 rounded-lg object-cover"
              loading="lazy"
            />
          ))}
          {user.photoUrls.length > 3 && (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-border)] text-xs font-medium text-[var(--color-text-muted)]">
              +{user.photoUrls.length - 3}
            </div>
          )}
        </div>
      )}
    </li>
  )
}

