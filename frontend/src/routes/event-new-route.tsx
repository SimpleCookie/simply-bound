import { createRoute } from '@tanstack/react-router'
import { EventNewPage } from '@/features/events/new/event-new-page'
import { rootRoute } from './root-route'

export const eventNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events/new',
  component: EventNewPage,
})
