import type { FastifyInstance } from 'fastify'
import { registerAdminRoutes } from '../../features/admin/routes'
import { registerAuthRoutes } from '../../features/auth/routes'
import { registerBlockReportRoutes } from '../../features/block-report/routes'
import { registerFeatureFlagRoutes } from '../../features/feature-flags/routes'
import { registerMessagingRoutes } from '../../features/messaging/routes'
import { registerNotificationRoutes } from '../../features/notifications/routes'
import { registerUserRoutes } from '../../features/users/routes'
import { registerVerificationRoutes } from '../../features/verification/routes'
import { registerEventRoutes } from '../../features/events/routes'

export const registerApiV1Routes = async (app: FastifyInstance): Promise<void> => {
  await app.register(registerAuthRoutes, { prefix: '/auth' })
  await app.register(registerUserRoutes, { prefix: '/users' })
  await app.register(registerVerificationRoutes, { prefix: '/verification' })
  await app.register(registerEventRoutes, { prefix: '/events' })
  await app.register(registerMessagingRoutes, { prefix: '/messaging' })
  await app.register(registerNotificationRoutes, { prefix: '/notifications' })
  await app.register(registerAdminRoutes, { prefix: '/admin' })
  await app.register(registerBlockReportRoutes, { prefix: '/safety' })
  await app.register(registerFeatureFlagRoutes, { prefix: '/feature-flags' })
}
