import { createRootRoute, Outlet } from '@tanstack/react-router'

const RootRouteComponent = () => <Outlet />

export const rootRoute = createRootRoute({
  component: RootRouteComponent,
})
