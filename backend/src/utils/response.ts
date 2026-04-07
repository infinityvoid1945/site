import type { FastifyReply } from 'fastify'

export const ok = <T>(reply: FastifyReply, data: T) => {
  reply.send({ data })
}
