import type { PublicUserProfile } from '@simply-bound/shared'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80'

type DiscoverUserGridItemProps = {
  readonly user: PublicUserProfile
  readonly onViewProfile: (userId: string) => void
}

export const DiscoverUserGridItem = ({ user, onViewProfile }: DiscoverUserGridItemProps) => {
  const details = [user.age ? `${String(user.age)}` : null, user.gender, user.education]
    .filter((d): d is string => Boolean(d))

  return (
    <li className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="aspect-square bg-[var(--color-border)]">
        <img
          src={user.avatarUrl ?? user.photoUrls[0] ?? PLACEHOLDER_IMG}
          alt={user.displayName}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="space-y-1 p-3">
        <p className="font-semibold text-[var(--color-text)]">
          {user.displayName}{user.age ? `, ${String(user.age)}` : ''}
        </p>
        {details.length > 0 && (
          <p className="text-xs text-[var(--color-text-muted)]">{details.join(' · ')}</p>
        )}
        {user.bio && <p className="line-clamp-2 text-sm text-[var(--color-text-muted)]">{user.bio}</p>}
        <button
          type="button"
          className="mt-2 w-full rounded-lg px-3 py-2 text-sm font-medium text-white"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={() => {
            onViewProfile(user.id)
          }}
        >
          View profile
        </button>
      </div>
    </li>
  )
}
