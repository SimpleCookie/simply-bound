import { createRouter, RouterProvider } from '@tanstack/react-router'
import { dashboardRoute } from '@/routes/dashboard-route'
import { discoverProfileRoute } from '@/routes/discover-profile-route'
import { eventDetailRoute } from '@/routes/event-detail-route'
import { eventNewRoute } from '@/routes/event-new-route'
import { rootRoute } from '@/routes/root-route'

const routeTree = rootRoute.addChildren([dashboardRoute, eventNewRoute, eventDetailRoute, discoverProfileRoute])

export const appRouter = createRouter({
  routeTree,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof appRouter
  }
}

export const AppRouterProvider = () => <RouterProvider router={appRouter} />
