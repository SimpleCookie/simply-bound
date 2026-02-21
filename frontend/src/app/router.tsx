import { createRouter, RouterProvider } from '@tanstack/react-router'
import { dashboardRoute } from '@/routes/dashboard-route'
import { rootRoute } from '@/routes/root-route'

const routeTree = rootRoute.addChildren([dashboardRoute])

export const appRouter = createRouter({
  routeTree,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof appRouter
  }
}

export const AppRouterProvider = () => <RouterProvider router={appRouter} />
