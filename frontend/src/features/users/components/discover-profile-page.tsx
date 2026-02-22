import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { apiClient } from '@/app/api/client'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80'

type DiscoverProfilePageProps = {
  readonly userId: string
}

export const DiscoverProfilePage = ({ userId }: DiscoverProfilePageProps) => {
  const navigate = useNavigate()

  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  if (usersQuery.isLoading) {
    return <div className="mx-auto max-w-3xl p-4 text-sm text-[var(--color-text-muted)]">Loading profile...</div>
  }

  if (usersQuery.isError || !usersQuery.data) {
    return (
      <div className="mx-auto max-w-3xl space-y-3 p-4">
        <p className="text-sm text-[var(--color-danger)]">Could not load profile.</p>
        <button
          className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
          onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
        >
          Back to Discover
        </button>
      </div>
    )
  }

  const users = usersQuery.data.items
  const userIndex = users.findIndex((user) => user.id === userId)
  const user = userIndex >= 0 ? users[userIndex] : null

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl space-y-3 p-4">
        <p className="text-sm text-[var(--color-danger)]">Profile not found.</p>
        <button
          className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
          onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
        >
          Back to Discover
        </button>
      </div>
    )
  }

  const hasNext = userIndex >= 0 && userIndex < users.length - 1

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-4">
      <button
        className="text-xs text-[var(--color-text-muted)] underline"
        onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
      >
        ← Back to Discover
      </button>

      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <img
              src={user.avatarUrl ?? user.photoUrls[0] ?? PLACEHOLDER_IMG}
              alt={user.displayName}
              className="aspect-square w-full rounded-xl object-cover"
            />
            {user.photoUrls.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {user.photoUrls.slice(0, 6).map((url, idx) => (
                  <img
                    key={`${url.slice(0, 20)}-${String(idx)}`}
                    src={url}
                    alt={`Photo ${String(idx + 1)}`}
                    className="h-20 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 text-sm text-[var(--color-text-muted)]">
            <p className="text-lg font-semibold text-[var(--color-text)]">{user.displayName}</p>
            {typeof user.age === 'number' && <p><span className="font-medium text-[var(--color-text)]">Age:</span> {String(user.age)}</p>}
            {user.gender && <p><span className="font-medium text-[var(--color-text)]">Gender:</span> {user.gender}</p>}
            {user.education && <p><span className="font-medium text-[var(--color-text)]">Education:</span> {user.education}</p>}
            {user.bio && <p><span className="font-medium text-[var(--color-text)]">Bio:</span> {user.bio}</p>}
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-2 pb-2">
        <button
          type="button"
          className="rounded-lg px-4 py-2 text-sm font-medium text-white"
          style={{ background: 'var(--gradient-brand)' }}
        >
          Like
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] disabled:opacity-50"
          disabled={!hasNext}
          onClick={() => {
            if (!hasNext) {
              return
            }
            const nextUser = users[userIndex + 1]
            void navigate({ to: '/discover/$userId', params: { userId: nextUser.id } })
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}
