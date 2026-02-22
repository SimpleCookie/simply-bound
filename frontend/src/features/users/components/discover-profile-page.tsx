import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { apiClient } from '@/app/api/client'
import { Button } from '@/components/ui/button'
import { SurfaceCard } from '@/components/ui/surface-card'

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
        <Button
          variant="outline"
          size="md"
          onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
        >
          Back to Discover
        </Button>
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
        <Button
          variant="outline"
          size="md"
          onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
        >
          Back to Discover
        </Button>
      </div>
    )
  }

  const hasNext = userIndex >= 0 && userIndex < users.length - 1

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-4">
      <Button
        variant="ghost"
        size="sm"
        className="rounded-none p-0"
        onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
      >
        ← Back to Discover
      </Button>

      <SurfaceCard as="section">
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
      </SurfaceCard>

      <div className="flex items-center justify-end gap-2 pb-2">
        <Button type="button" variant="primary" size="md">
          Like
        </Button>
        <Button
          type="button"
          variant="outline"
          size="md"
          className="disabled:opacity-50"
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
        </Button>
      </div>
    </div>
  )
}
