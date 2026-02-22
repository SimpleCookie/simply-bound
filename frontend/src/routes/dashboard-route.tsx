import { createRoute } from '@tanstack/react-router'
import { DashboardPage } from '@/features/dashboard/components/dashboard-page'
import { rootRoute } from './root-route'

const allowedTabs = new Set(['events', 'discover', 'matches', 'messages', 'profile'])

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: (search: Record<string, unknown>) => {
    const tabCandidate = typeof search.tab === 'string' ? search.tab : undefined
    if (tabCandidate && allowedTabs.has(tabCandidate)) {
      return { tab: tabCandidate }
    }
    return {}
  },
  component: DashboardPage,
})
