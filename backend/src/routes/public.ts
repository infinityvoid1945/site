import type { FastifyInstance } from 'fastify'
import { Op } from 'sequelize'
import { PRODUCT_STATUS } from '../constants/product.js'
import { Category, Product, QrCode, Setting } from '../models/index.js'
import { ok } from '../utils/response.js'

export const registerPublicRoutes = (app: FastifyInstance) => {
  app.get('/public/categories', async (request, reply) => {
    const categories = await Category.findAll({ order: [['id', 'DESC']] })
    ok(reply, categories)
  })

  app.get('/public/products', async (request, reply) => {
    const products = await Product.findAll({
      where: {
        isActive: true,
        [Op.or]: [{ status: PRODUCT_STATUS.approved }, { status: null }],
      },
      include: [{ model: Category, as: 'category' }],
      order: [['createdAt', 'DESC']],
    })
    ok(reply, products)
  })

  app.get('/public/products/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const product = await Product.findOne({
      where: {
        id,
        isActive: true,
        [Op.or]: [{ status: PRODUCT_STATUS.approved }, { status: null }],
      },
      include: [{ model: Category, as: 'category' }],
    })
    if (!product) {
      reply.code(404).send({ message: '商品不存在' })
      return
    }
    ok(reply, product)
  })

  app.post('/public/orders', async (request, reply) => {
    reply.code(403).send({ message: '请登录后下单' })
  })

  app.get('/public/orders/:publicId', async (request, reply) => {
    reply.code(403).send({ message: '请登录后查看订单' })
  })

  app.get('/public/donation-qr', async (request, reply) => {
    const qr = await QrCode.findOne({ where: { type: 'donation' } })
    if (!qr) {
      reply.code(404).send({ message: '二维码未配置' })
      return
    }
    ok(reply, qr)
  })

  app.get('/public/payment-qr', async (request, reply) => {
    const qr = await QrCode.findOne({ where: { type: 'payment' } })
    if (!qr) {
      reply.code(404).send({ message: '二维码未配置' })
      return
    }
    ok(reply, qr)
  })

  app.get('/public/settings', async (request, reply) => {
    const settings = await Setting.findAll({ order: [['id', 'ASC']] })
    const result: Record<string, string> = {}
    settings.forEach((item) => {
      result[item.key] = item.value ?? ''
    })
    ok(reply, result)
  })
}
