import { createRoute } from '@tanstack/react-router'
import { BottomNav } from '@/features/dashboard/bottom-nav'
import { DashboardHeader } from '@/features/dashboard/dashboard-header'
import { DiscoverProfilePage } from '@/features/users/discover/discover-profile-page'
import { rootRoute } from './root-route'

const DiscoverProfileRouteComponent = () => {
  const navigate = discoverProfileRoute.useNavigate()
  const { userId } = discoverProfileRoute.useParams()

  return (
    <div className="flex h-full flex-col bg-[var(--color-bg)]">
      <DashboardHeader activeTab="discover" />

      <main className="flex-1 overflow-y-auto pb-20">
        <DiscoverProfilePage userId={userId} />
      </main>

      <BottomNav
        activeTab="discover"
        onTabChange={(tab) => {
          void navigate({
            to: '/',
            search: { tab: tab === 'events' ? undefined : tab },
          })
        }}
      />
    </div>
  )
}

export const discoverProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/discover/$userId',
  component: DiscoverProfileRouteComponent,
})
