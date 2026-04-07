import 'fastify'

declare module 'fastify' {
  interface FastifyRequest {
    admin?: {
      id: number
      username: string
    }
    user?: {
      id: number
      username: string
      isActive?: boolean
    }
  }

  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
    authenticateUser: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
  }
}
