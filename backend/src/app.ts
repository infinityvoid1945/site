import Fastify from 'fastify'
import cors from '@fastify/cors'
import sensible from '@fastify/sensible'
import multipart from '@fastify/multipart'
import fastifyStatic from '@fastify/static'
import path from 'node:path'
import { env } from './config.js'
import { initDb } from './db/index.js'
import { User } from './models/index.js'
import { registerRoutes } from './routes/index.js'
import { verifyAdminToken, verifyUserToken } from './utils/auth.js'
import { ensureUploadDir } from './utils/upload.js'

export const buildApp = async () => {
  const app = Fastify({ logger: true })

  app.register(cors, { origin: true })
  app.register(sensible)
  app.register(multipart, {
    attachFieldsToBody: true,
    limits: { fileSize: 10 * 1024 * 1024 },
  })

  await ensureUploadDir()
  app.register(fastifyStatic, {
    root: path.resolve(env.uploadDir),
    prefix: '/uploads/',
    decorateReply: false,
  })
  const frontendRoot = path.resolve(process.cwd(), '../frontend/dist')
  app.register(fastifyStatic, {
    root: frontendRoot,
    index: ['index.html'],
  })

  app.decorate('authenticate', async (request, reply) => {
    const auth = request.headers.authorization
    if (!auth) {
      reply.code(401).send({ message: '未授权' })
      return
    }
    const token = auth.replace('Bearer ', '')
    try {
      request.admin = verifyAdminToken(token)
    } catch (error) {
      reply.code(401).send({ message: '未授权' })
      return
    }
  })

  app.decorate('authenticateUser', async (request, reply) => {
    const auth = request.headers.authorization
    if (!auth) {
      reply.code(401).send({ message: '未登录' })
      return
    }
    const token = auth.replace('Bearer ', '')
    try {
      const payload = verifyUserToken(token)
      const user = await User.findByPk(payload.id)
      if (!user) {
        reply.code(401).send({ message: '未登录' })
        return
      }
      if (!user.isActive) {
        reply.code(403).send({ message: '账号已被禁用' })
        return
      }
      request.user = { id: user.id, username: user.username, isActive: user.isActive }
    } catch (error) {
      reply.code(401).send({ message: '未登录' })
      return
    }
  })

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error)
    const message = error instanceof Error ? error.message : '服务器错误'
    if (reply.statusCode >= 400) {
      reply.send({ message })
      return
    }
    reply.code(500).send({ message })
  })

  await initDb()
  registerRoutes(app)

  app.setNotFoundHandler((request, reply) => {
    if (request.url.startsWith('/api') || request.url.startsWith('/uploads')) {
      reply.code(404).send({ message: 'Not Found' })
      return
    }
    reply.type('text/html').sendFile('index.html')
  })

  return app
}
