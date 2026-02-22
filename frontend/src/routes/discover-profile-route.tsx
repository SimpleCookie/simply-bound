import { createRoute } from '@tanstack/react-router'
import { DiscoverProfilePage } from '@/features/users/components/discover-profile-page'
import { rootRoute } from './root-route'

const DiscoverProfileRouteComponent = () => {
  const { userId } = discoverProfileRoute.useParams()
  return <DiscoverProfilePage userId={userId} />
}

export const discoverProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/discover/$userId',
  component: DiscoverProfileRouteComponent,
})
