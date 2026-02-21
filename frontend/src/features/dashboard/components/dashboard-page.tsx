import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { ThemeToggle } from '@/app/theme/theme-toggle'
import { MessagesList } from '@/features/messaging/components/messages-list'
import { ProfileEditor } from '@/features/users/components/profile-editor'
import { UsersList } from '@/features/users/components/users-list'
import { WalkRequestsList } from '@/features/walks/components/walk-requests-list'

const staticConversationId: string | null = null

export const DashboardPage = () => {
  const meQuery = useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => apiClient.users.me(),
  })

  return (
    <main className="min-h-screen bg-[var(--color-bg)] p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">Simply Bound</h1>
        <ThemeToggle />
      </header>

      <section className="mb-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="mb-2 text-lg font-semibold text-[var(--color-text)]">Current user</h2>
        {meQuery.isLoading && <p className="text-sm text-[var(--color-text-muted)]">Loading profile...</p>}
        {meQuery.isError && <p className="text-sm text-[var(--color-danger)]">Not authenticated</p>}
        {meQuery.data && (
          <>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {meQuery.data.avatarUrl ? (
                <img
                  src={meQuery.data.avatarUrl}
                  alt={`${meQuery.data.displayName} profile`}
                  className="h-16 w-16 rounded-full border border-[var(--color-border)] object-cover"
                  loading="lazy"
                />
              ) : null}

              {meQuery.data.photoUrls.map((photoUrl, index) => (
                <img
                  key={`me-photo-${String(index)}`}
                  src={photoUrl}
                  alt={`Extra profile photo ${String(index + 1)}`}
                  className="h-12 w-12 rounded-md border border-[var(--color-border)] object-cover"
                  loading="lazy"
                />
              ))}
            </div>

            <p className="text-sm text-[var(--color-text)]">
              {meQuery.data.displayName} ({meQuery.data.email})
            </p>
            <ProfileEditor user={meQuery.data} />
          </>
        )}
      </section>

      <section className="mb-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="mb-3 text-lg font-semibold text-[var(--color-text)]">Users</h2>
          <UsersList />
        </div>
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="mb-3 text-lg font-semibold text-[var(--color-text)]">Walk Requests</h2>
          <WalkRequestsList />
        </div>
      </section>

      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="mb-3 text-lg font-semibold text-[var(--color-text)]">Messages (polling)</h2>
        <MessagesList conversationId={staticConversationId} />
      </section>
    </main>
  )
}
