import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { SurfaceCard } from '@/components/ui/surface-card'
import { ProfileEditor } from '@/features/users/profile/profile-editor'
import { DashboardProfileErrorState } from './dashboard-profile-error-state'

export const DashboardProfileTab = () => {
  const meQuery = useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => apiClient.users.me(),
  })

  if (meQuery.isLoading) {
    return (
      <div className="mx-auto max-w-lg px-4 pt-4">
        <div className="flex justify-center py-12">
          <svg className="h-8 w-8 animate-spin text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        </div>
      </div>
    )
  }

  if (meQuery.isError) {
    return <DashboardProfileErrorState />
  }

  if (!meQuery.data) {
    return null
  }

  return (
    <div className="mx-auto max-w-lg px-4 pt-4">
      <div className="flex flex-col gap-6">
        <div
          className="relative overflow-hidden rounded-3xl p-6 text-white"
          style={{ background: 'var(--gradient-brand)' }}
        >
          <div className="flex items-center gap-4">
            {meQuery.data.avatarUrl ? (
              <img
                src={meQuery.data.avatarUrl}
                alt={meQuery.data.displayName}
                className="h-20 w-20 rounded-2xl border-2 border-white/30 object-cover shadow-lg"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 text-3xl">
                👤
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">{meQuery.data.displayName}</h2>
              <p className="text-sm text-white/80">{meQuery.data.email}</p>
              {meQuery.data.bio && (
                <p className="mt-1 text-sm text-white/70 line-clamp-2">{meQuery.data.bio}</p>
              )}
            </div>
          </div>

          {meQuery.data.photoUrls.length > 0 && (
            <div className="mt-4 flex gap-2">
              {meQuery.data.photoUrls.slice(0, 5).map((url, i) => (
                <img
                  key={`me-photo-${String(i)}`}
                  src={url}
                  alt={`Photo ${String(i + 1)}`}
                  className="h-12 w-12 rounded-xl border border-white/30 object-cover"
                  loading="lazy"
                />
              ))}
            </div>
          )}
        </div>

        <SurfaceCard className="rounded-3xl p-5 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-[var(--color-text)]">Edit profile</h3>
          <ProfileEditor user={meQuery.data} />
        </SurfaceCard>
      </div>
    </div>
  )
}
