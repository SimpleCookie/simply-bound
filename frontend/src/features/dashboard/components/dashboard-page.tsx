import { useQuery } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { apiClient } from '@/app/api/client'
import { ThemeToggle } from '@/app/theme/theme-toggle'
import { DiscoverView } from '@/features/discover/components/discover-view'
import { MessagesList } from '@/features/messaging/components/messages-list'
import { ProfileEditor } from '@/features/users/components/profile-editor'
import { UsersList } from '@/features/users/components/users-list'
import { EventsList } from '@/features/events/components/events-list'
import { BottomNav } from './bottom-nav'
import type { Tab } from './bottom-nav'

const staticConversationId: string | null = null

const TAB_TITLES: Record<Tab, string> = {
  events: 'Events',
  discover: 'Discover',
  matches: 'Matches',
  messages: 'Messages',
  profile: 'My Profile',
}

export const DashboardPage = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: '/' })
  const [activeTab, setActiveTab] = useState<Tab>((search.tab as Tab | undefined) ?? 'events')

  useEffect(() => {
    setActiveTab((search.tab as Tab | undefined) ?? 'events')
  }, [search.tab])

  const meQuery = useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => apiClient.users.me(),
  })

  const onTabChange = (tab: Tab) => {
    setActiveTab(tab)
    void navigate({
      to: '/',
      search: { tab: tab === 'events' ? undefined : tab },
    })
  }

  return (
    <div className="flex h-full flex-col bg-[var(--color-bg)]">
      {/* Top app bar */}
      <header
        className="sticky top-0 z-30 flex items-center justify-between border-b bg-[var(--color-nav)] px-4 py-3"
        style={{ borderColor: 'var(--color-nav-border)' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">🐾</span>
          <h1
            className="text-lg font-bold"
            style={{
              background: 'var(--gradient-brand)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Simply Bound
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Tab title (desktop breadcrumb) */}
          <span className="hidden text-sm font-medium text-[var(--color-text-muted)] sm:block">
            {TAB_TITLES[activeTab]}
          </span>
          <ThemeToggle />
        </div>
      </header>

      {/* Scrollable page content  (pb-20 = space for bottom nav) */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'discover' && (
          <DiscoverView />
        )}

        {activeTab === 'matches' && (
          <div className="px-4 pt-4">
            <p className="mb-4 text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
              People near you
            </p>
            <UsersList />
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="flex h-full flex-col">
            <div className="mx-auto w-full max-w-lg flex-1">
              <MessagesList conversationId={staticConversationId} currentUserId={meQuery.data?.id} />
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <EventsList />
        )}

        {activeTab === 'profile' && (
          <div className="mx-auto max-w-lg px-4 pt-4">
            {meQuery.isLoading && (
              <div className="flex justify-center py-12">
                <svg className="h-8 w-8 animate-spin text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
              </div>
            )}
            {meQuery.isError && (
              <p className="py-4 text-center text-sm text-[var(--color-danger)]">Could not load profile</p>
            )}
            {meQuery.data && (
              <div className="flex flex-col gap-6">
                {/* Profile header card */}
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

                  {/* Extra thumbnail photos */}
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

                {/* Edit form */}
                <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
                  <h3 className="mb-4 text-base font-semibold text-[var(--color-text)]">Edit profile</h3>
                  <ProfileEditor user={meQuery.data} />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom navigation */}
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  )
}

