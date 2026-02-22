import { createRoute } from '@tanstack/react-router'
import { EventDetailPage } from '@/features/events/components/event-detail-page'
import { rootRoute } from './root-route'

const EventDetailRouteComponent = () => {
  const { eventId } = eventDetailRoute.useParams()
  return <EventDetailPage eventId={eventId} />
}

export const eventDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events/$eventId',
  component: EventDetailRouteComponent,
})
