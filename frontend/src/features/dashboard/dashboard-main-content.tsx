import { useNavigate } from '@tanstack/react-router'
import { DiscoverView } from '@/features/discover/discover-view'
import { EventsList } from '@/features/events/list/events-list'
import { MessagesList } from '@/features/messaging/messages-list'
import { UsersList } from '@/features/users/list/users-list'
import { DashboardProfileTab } from './dashboard-profile-tab'
import type { Tab } from './bottom-nav'

type DashboardMainContentProps = {
  readonly activeTab: Tab
  readonly currentUserId: string | undefined
  readonly conversationId: string | null
}

export const DashboardMainContent = ({
  activeTab,
  currentUserId,
  conversationId,
}: DashboardMainContentProps) => {
  const navigate = useNavigate()

  return (
    <main className="flex-1 overflow-y-auto pb-20">
      {activeTab === 'discover' && (
        <DiscoverView />
      )}

      {activeTab === 'matches' && (
        <div className="px-4 pt-4">
          <p className="mb-4 text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            People near you
          </p>
          <UsersList
            onViewProfile={(userId) => {
              void navigate({ to: '/discover/$userId', params: { userId } })
            }}
          />
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="flex h-full flex-col">
          <div className="mx-auto w-full max-w-lg flex-1">
            <MessagesList conversationId={conversationId} currentUserId={currentUserId} />
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <EventsList />
      )}

      {activeTab === 'profile' && <DashboardProfileTab />}
    </main>
  )
}
