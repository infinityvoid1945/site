import type { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import type { MultipartFile } from '@fastify/multipart'
import { Op } from 'sequelize'
import { sequelize } from '../db/index.js'
import { Admin, Category, ContentBlock, Order, OrderItem, Product, QrCode, Setting, User } from '../models/index.js'
import { ok } from '../utils/response.js'
import { signAdminToken } from '../utils/auth.js'
import { saveUploadedFile } from '../utils/upload.js'
import { ORDER_STATUS } from '../constants/order.js'
import { PRODUCT_STATUS } from '../constants/product.js'

const parseBoolean = (value: unknown) => value === true || value === 'true'

const parseFile = (value: unknown) => {
  if (value && typeof value === 'object' && 'file' in value) {
    return value as MultipartFile
  }
  return null
}

export const registerAuthRoutes = (app: FastifyInstance) => {
  app.post('/admin/login', async (request, reply) => {
    const body = request.body as { username?: string; password?: string }
    if (!body?.username || !body?.password) {
      reply.code(400).send({ message: '账号或密码不能为空' })
      return
    }
    const admin = await Admin.findOne({ where: { username: body.username } })
    if (!admin) {
      reply.code(401).send({ message: '账号或密码错误' })
      return
    }
    const matched = await bcrypt.compare(body.password, admin.passwordHash)
    if (!matched) {
      reply.code(401).send({ message: '账号或密码错误' })
      return
    }
    const token = signAdminToken({ id: admin.id, username: admin.username })
    ok(reply, { token })
  })
}

export const registerAdminRoutes = (app: FastifyInstance) => {
  app.register(
    async (adminApp) => {
      adminApp.addHook('onRequest', adminApp.authenticate)

      adminApp.get('/dashboard', async (request, reply) => {
        const totalOrders = await Order.count()
        const pendingOrders = await Order.count({ where: { status: ORDER_STATUS.pending } })
        const totalProducts = await Product.count()
        const totalRevenue = await Order.sum('totalAmount')
        ok(reply, {
          totalOrders,
          pendingOrders,
          totalProducts,
          totalRevenue: Number(totalRevenue ?? 0),
        })
      })

      adminApp.get('/content', async (request, reply) => {
        const blocks = await ContentBlock.findAll({ order: [['id', 'ASC']] })
        ok(reply, blocks)
      })

      adminApp.put('/content', async (request, reply) => {
        const blocks = (request.body as ContentBlock[]) ?? []
        for (const block of blocks) {
          if (!block.key) continue
          await ContentBlock.upsert({
            id: block.id,
            key: block.key,
            title: block.title,
            body: block.body,
            imageUrl: block.imageUrl,
          })
        }
        const updated = await ContentBlock.findAll({ order: [['id', 'ASC']] })
        ok(reply, updated)
      })

      adminApp.get('/categories', async (request, reply) => {
        const categories = await Category.findAll({ order: [['id', 'DESC']] })
        ok(reply, categories)
      })

      adminApp.post('/categories', async (request, reply) => {
        const body = request.body as { name?: string; description?: string }
        if (!body?.name) {
          reply.code(400).send({ message: '分类名称不能为空' })
          return
        }
        const created = await Category.create({ name: body.name, description: body.description })
        ok(reply, created)
      })

      adminApp.put('/categories/:id', async (request, reply) => {
        const { id } = request.params as { id: string }
        const body = request.body as { name?: string; description?: string }
        await Category.update({ name: body.name, description: body.description }, { where: { id } })
        const updated = await Category.findByPk(id)
        ok(reply, updated)
      })

      adminApp.delete('/categories/:id', async (request, reply) => {
        const { id } = request.params as { id: string }
        await Category.destroy({ where: { id } })
        ok(reply, true)
      })

      adminApp.get('/products', async (request, reply) => {
        const { status } = request.query as { status?: string }
        const where: Record<string | symbol, any> = {}
        if (status && Object.values(PRODUCT_STATUS).includes(status as any)) {
          where.status = status
        }
        const products = await Product.findAll({
          where,
          include: [
            { model: Category, as: 'category' },
            { model: User, as: 'owner' },
          ],
          order: [['createdAt', 'DESC']],
        })
        ok(reply, products)
      })

      adminApp.post('/products/:id/review', async (request, reply) => {
        const { id } = request.params as { id: string }
        const body = request.body as { status?: string; rejectReason?: string }
        if (!body?.status || ![PRODUCT_STATUS.approved, PRODUCT_STATUS.rejected].includes(body.status as any)) {
          reply.code(400).send({ message: '审核状态不正确' })
          return
        }
        const product = await Product.findByPk(id)
        if (!product) {
          reply.code(404).send({ message: '商品不存在' })
          return
        }
        if (body.status === PRODUCT_STATUS.rejected && !body.rejectReason?.trim()) {
          reply.code(400).send({ message: '请填写驳回原因' })
          return
        }
        const updateData: Record<string, any> = {
          status: body.status,
          reviewedBy: request.admin?.id,
          reviewedAt: new Date(),
          rejectReason: body.status === PRODUCT_STATUS.rejected ? body.rejectReason?.trim() : null,
          isActive: body.status === PRODUCT_STATUS.approved,
        }
        await product.update(updateData)
        const updated = await Product.findByPk(id, {
          include: [
            { model: Category, as: 'category' },
            { model: User, as: 'owner' },
          ],
        })
        ok(reply, updated)
      })

      adminApp.get('/orders', async (request, reply) => {
        const orders = await Order.findAll({
          include: [
            {
              model: OrderItem,
              as: 'items',
              include: [{ model: Product, as: 'product' }],
            },
          ],
          order: [['createdAt', 'DESC']],
        })
        ok(reply, orders)
      })

      adminApp.patch('/orders/:id/status', async (request, reply) => {
        const { id } = request.params as { id: string }
        const body = request.body as { status?: string }
        const statusList = Object.values(ORDER_STATUS)
        const nextStatus = body?.status as (typeof statusList)[number] | undefined
        if (!nextStatus || !statusList.includes(nextStatus)) {
          reply.code(400).send({ message: '状态不正确' })
          return
        }
        await Order.update({ status: nextStatus }, { where: { id } })
        const updated = await Order.findByPk(id, {
          include: [
            {
              model: OrderItem,
              as: 'items',
              include: [{ model: Product, as: 'product' }],
            },
          ],
        })
        ok(reply, updated)
      })

      adminApp.get('/donation-qr', async (request, reply) => {
        const qr = await QrCode.findOne({ where: { type: 'donation' } })
        ok(reply, qr)
      })

      adminApp.put('/donation-qr', async (request, reply) => {
        const body = request.body as Record<string, any>
        const file = parseFile(body.image)
        if (!file) {
          reply.code(400).send({ message: '请上传二维码图片' })
          return
        }
        const imageUrl = await saveUploadedFile(file)
        const [qr] = await QrCode.findOrCreate({
          where: { type: 'donation' },
          defaults: { title: '捐款二维码', imageUrl },
        })
        await qr.update({ imageUrl })
        ok(reply, qr)
      })

      adminApp.get('/payment-qr', async (request, reply) => {
        const qr = await QrCode.findOne({ where: { type: 'payment' } })
        ok(reply, qr)
      })

      adminApp.put('/payment-qr', async (request, reply) => {
        const body = request.body as Record<string, any>
        const file = parseFile(body.image)
        if (!file) {
          reply.code(400).send({ message: '请上传二维码图片' })
          return
        }
        const imageUrl = await saveUploadedFile(file)
        const [qr] = await QrCode.findOrCreate({
          where: { type: 'payment' },
          defaults: { title: '商品收款二维码', imageUrl },
        })
        await qr.update({ imageUrl })
        ok(reply, qr)
      })

      adminApp.get('/settings', async (request, reply) => {
        const settings = await Setting.findAll({ order: [['id', 'ASC']] })
        const result: Record<string, string> = {}
        settings.forEach((item) => {
          result[item.key] = item.value ?? ''
        })
        ok(reply, result)
      })

      adminApp.post('/settings', async (request, reply) => {
        const body = (request.body ?? {}) as Record<string, string>
        for (const [key, value] of Object.entries(body)) {
          const existing = await Setting.findOne({ where: { key } })
          if (existing) {
            await existing.update({ value: String(value ?? '') })
          } else {
            await Setting.create({ key, value: String(value ?? '') })
          }
        }
        ok(reply, { message: '设置保存成功' })
      })

      adminApp.post('/password', async (request, reply) => {
        const body = request.body as { password?: string }
        const password = body?.password?.trim()
        if (!password || password.length < 6) {
          reply.code(400).send({ message: '密码长度至少6位' })
          return
        }
        if (!request.admin) {
          reply.code(401).send({ message: '未授权' })
          return
        }
        const passwordHash = await bcrypt.hash(password, 10)
        await Admin.update({ passwordHash }, { where: { id: request.admin.id } })
        ok(reply, { message: '密码修改成功' })
      })

      adminApp.get('/users', async (request, reply) => {
        const { keyword } = request.query as { keyword?: string }
        const trimmed = keyword?.trim()
        const where = trimmed
          ? {
              [Op.or]: [
                { username: { [Op.like]: `%${trimmed}%` } },
                { email: { [Op.like]: `%${trimmed}%` } },
                { displayName: { [Op.like]: `%${trimmed}%` } },
              ],
            }
          : {}

        const users = await User.findAll({
          where,
          order: [['createdAt', 'DESC']],
        })

        const orderCounts = await Order.findAll({
          attributes: ['userId', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
          where: { userId: { [Op.ne]: null } },
          group: ['userId'],
        })
        const productCounts = await Product.findAll({
          attributes: ['ownerId', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
          where: { ownerId: { [Op.ne]: null } },
          group: ['ownerId'],
        })
        const orderCountMap = new Map<number, number>()
        orderCounts.forEach((row) => {
          const raw = row.get('userId') as number | null
          const count = Number(row.get('count') ?? 0)
          if (raw) orderCountMap.set(raw, count)
        })
        const productCountMap = new Map<number, number>()
        productCounts.forEach((row) => {
          const raw = row.get('ownerId') as number | null
          const count = Number(row.get('count') ?? 0)
          if (raw) productCountMap.set(raw, count)
        })

        const result = users.map((user) => ({
          id: user.id,
          username: user.username,
          email: user.email,
          displayName: user.displayName ?? '',
          phone: user.phone ?? '',
          isActive: user.isActive,
          orderCount: orderCountMap.get(user.id) ?? 0,
          productCount: productCountMap.get(user.id) ?? 0,
          createdAt: user.createdAt,
        }))
        ok(reply, result)
      })

      adminApp.patch('/users/:id/status', async (request, reply) => {
        const { id } = request.params as { id: string }
        const body = request.body as { isActive?: boolean | string }
        if (body?.isActive === undefined) {
          reply.code(400).send({ message: '缺少状态参数' })
          return
        }
        const isActive = parseBoolean(body.isActive)
        const user = await User.findByPk(id)
        if (!user) {
          reply.code(404).send({ message: '用户不存在' })
          return
        }
        await user.update({ isActive })
        const orderCount = await Order.count({ where: { userId: user.id } })
        const productCount = await Product.count({ where: { ownerId: user.id } })
        ok(reply, {
          id: user.id,
          username: user.username,
          email: user.email,
          displayName: user.displayName ?? '',
          phone: user.phone ?? '',
          isActive: user.isActive,
          orderCount,
          productCount,
          createdAt: user.createdAt,
        })
      })
    },
    { prefix: '/admin' }
  )
}
