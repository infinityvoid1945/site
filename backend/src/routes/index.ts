import type { FastifyInstance } from 'fastify'
import { registerAdminRoutes, registerAuthRoutes } from './admin.js'
import { registerPublicRoutes } from './public.js'
import { registerUserRoutes } from './user.js'

export const registerRoutes = (app: FastifyInstance) => {
  app.register(
    async (apiApp) => {
      registerAuthRoutes(apiApp)
      registerAdminRoutes(apiApp)
      registerPublicRoutes(apiApp)
      registerUserRoutes(apiApp)
    },
    { prefix: '/api' }
  )
}
