import type { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import { sequelize } from '../db/index.js'
import { DELIVERY_METHOD, ORDER_STATUS } from '../constants/order.js'
import { PRODUCT_STATUS } from '../constants/product.js'
import { Order, OrderItem, Product, User, Category } from '../models/index.js'
import { signUserToken } from '../utils/auth.js'
import { ok } from '../utils/response.js'
import { saveUploadedFile } from '../utils/upload.js'
import type { MultipartFile } from '@fastify/multipart'

const CAPTCHA_EXPIRES_IN = 10 * 60 * 1000
const captchaStore = new Map<string, { answer: number; expiresAt: number }>()
const USERNAME_REGEX = /^[A-Za-z0-9\u4e00-\u9fa5]+$/
const PHONE_REGEX = /^\+\d{6,15}$/

const cleanupCaptcha = () => {
  const now = Date.now()
  for (const [key, value] of captchaStore.entries()) {
    if (value.expiresAt <= now) {
      captchaStore.delete(key)
    }
  }
}

const generateCaptcha = () => {
  cleanupCaptcha()
  const operators = ['+', '-', '*', '/'] as const
  let expression = ''
  let answer = 0
  while (true) {
    const operator = operators[Math.floor(Math.random() * operators.length)]
    if (operator === '+') {
      const a = Math.floor(Math.random() * 99) + 1
      const b = Math.floor(Math.random() * (100 - a)) + 1
      answer = a + b
      if (answer > 0 && answer <= 100) {
        expression = `${a} + ${b} = ?`
        break
      }
    }
    if (operator === '-') {
      const a = Math.floor(Math.random() * 99) + 2
      const b = Math.floor(Math.random() * (a - 1)) + 1
      answer = a - b
      if (answer > 0 && answer <= 100) {
        expression = `${a} - ${b} = ?`
        break
      }
    }
    if (operator === '*') {
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * Math.floor(100 / a)) + 1
      answer = a * b
      if (answer > 0 && answer <= 100) {
        expression = `${a} * ${b} = ?`
        break
      }
    }
    if (operator === '/') {
      const b = Math.floor(Math.random() * 10) + 1
      const a = Math.floor(Math.random() * 10) + 1
      const product = a * b
      answer = a
      if (answer > 0 && answer <= 100 && product <= 100) {
        expression = `${product} / ${b} = ?`
        break
      }
    }
  }

  const width = 140
  const height = 50
  const bgColor = '#F2F8F7'
  const textColor = '#0F6B6F'
  const noiseLines = Array.from({ length: 5 })
    .map(() => {
      const x1 = Math.floor(Math.random() * width)
      const y1 = Math.floor(Math.random() * height)
      const x2 = Math.floor(Math.random() * width)
      const y2 = Math.floor(Math.random() * height)
      const stroke = `rgba(15,107,111,${(Math.random() * 0.5 + 0.2).toFixed(2)})`
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1" />`
    })
    .join('')

  const noiseDots = Array.from({ length: 20 })
    .map(() => {
      const cx = Math.floor(Math.random() * width)
      const cy = Math.floor(Math.random() * height)
      const r = Math.random() * 1.5 + 0.5
      const fill = `rgba(15,107,111,${(Math.random() * 0.5 + 0.2).toFixed(2)})`
      return `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${fill}" />`
    })
    .join('')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${bgColor}" rx="10" ry="10"/>
      ${noiseLines}
      ${noiseDots}
      <text x="50%" y="55%" text-anchor="middle" font-size="22" font-family="Arial, sans-serif" fill="${textColor}">
        ${expression}
      </text>
    </svg>
  `
  const id = randomUUID()
  captchaStore.set(id, { answer, expiresAt: Date.now() + CAPTCHA_EXPIRES_IN })
  const base64 = Buffer.from(svg).toString('base64')
  return { id, image: `data:image/svg+xml;base64,${base64}` }
}

const verifyCaptcha = (id: string, input: number) => {
  cleanupCaptcha()
  const record = captchaStore.get(id)
  if (!record) return false
  captchaStore.delete(id)
  return record.answer === input
}

const parseFile = (value: unknown) => {
  if (value && typeof value === 'object' && 'file' in value) {
    return value as MultipartFile
  }
  return null
}

const normalizePhone = (value?: string | null) => {
  if (!value) return ''
  const trimmed = value.trim()
  if (!trimmed) return ''
  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return ''
  return hasPlus ? `+${digits}` : digits
}

export const registerUserRoutes = (app: FastifyInstance) => {
  app.register(
    async (userApp) => {
      userApp.get('/captcha', async (request, reply) => {
        ok(reply, generateCaptcha())
      })

      userApp.post('/register', async (request, reply) => {
        const body = request.body as {
          username?: string
          email?: string
          password?: string
          displayName?: string
          phone?: string
          captchaId?: string
          captchaAnswer?: number | string
        }
        const username = body?.username?.trim()
        const password = body?.password?.trim()
        const email = body?.email?.trim()
        const normalizedPhone = normalizePhone(body?.phone)
        const captchaId = body?.captchaId?.trim()
        const captchaAnswer = Number(body?.captchaAnswer)
        if (!username || !password || !email) {
          reply.code(400).send({ message: '账号、邮箱或密码不能为空' })
          return
        }
        if (!USERNAME_REGEX.test(username)) {
          reply.code(400).send({ message: '账号仅支持中文、字母或数字' })
          return
        }
        if (password.length < 6) {
          reply.code(400).send({ message: '密码长度至少6位' })
          return
        }
        if (!captchaId || !Number.isFinite(captchaAnswer) || captchaAnswer <= 0) {
          reply.code(400).send({ message: '请完成验证码' })
          return
        }
        if (!verifyCaptcha(captchaId, captchaAnswer)) {
          reply.code(400).send({ message: '验证码错误或已过期' })
          return
        }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          reply.code(400).send({ message: '邮箱格式不正确' })
          return
        }
        if (normalizedPhone && !PHONE_REGEX.test(normalizedPhone)) {
          reply.code(400).send({ message: '手机号格式不正确' })
          return
        }
        const exists = await User.findOne({ where: { username } })
        if (exists) {
          reply.code(400).send({ message: '账号已存在' })
          return
        }
        const emailExists = await User.findOne({ where: { email } })
        if (emailExists) {
          reply.code(400).send({ message: '邮箱已被注册' })
          return
        }
        if (normalizedPhone) {
          const phoneExists = await User.findOne({ where: { phone: normalizedPhone } })
          if (phoneExists) {
            reply.code(400).send({ message: '手机号已被注册' })
            return
          }
        }
        const passwordHash = await bcrypt.hash(password, 10)
        const created = await User.create({
          username,
          email,
          displayName: body?.displayName?.trim() || username,
          phone: normalizedPhone || null,
          passwordHash,
        })
        const token = signUserToken({ id: created.id, username: created.username })
        ok(reply, { token })
      })

      userApp.post('/login', async (request, reply) => {
        const body = request.body as { username?: string; account?: string; password?: string }
        const account = body?.account?.trim() || body?.username?.trim()
        const password = body?.password?.trim()
        if (!account || !password) {
          reply.code(400).send({ message: '账号或密码不能为空' })
          return
        }
        const normalizedPhone = normalizePhone(account)
        let user =
          account.includes('@')
            ? await User.findOne({ where: { email: account } })
            : account.startsWith('+') && PHONE_REGEX.test(normalizedPhone)
              ? await User.findOne({ where: { phone: normalizedPhone } })
              : null
        if (!user) {
          user = await User.findOne({ where: { username: account } })
        }
        if (!user) {
          reply.code(401).send({ message: '账号或密码错误' })
          return
        }
        if (!user.isActive) {
          reply.code(403).send({ message: '账号已被禁用' })
          return
        }
        const matched = await bcrypt.compare(password, user.passwordHash)
        if (!matched) {
          reply.code(401).send({ message: '账号或密码错误' })
          return
        }
        const token = signUserToken({ id: user.id, username: user.username })
        ok(reply, { token })
      })

      userApp.register(async (authedApp) => {
        authedApp.addHook('onRequest', authedApp.authenticateUser)

        authedApp.get('/profile', async (request, reply) => {
          const user = await User.findByPk(request.user?.id)
          if (!user) {
            reply.code(404).send({ message: '用户不存在' })
            return
          }
          ok(reply, {
            id: user.id,
            username: user.username,
            email: user.email,
            displayName: user.displayName ?? user.username,
            phone: user.phone ?? '',
          })
        })

        authedApp.put('/profile', async (request, reply) => {
          const body = request.body as { displayName?: string; phone?: string }
          const displayName = body?.displayName?.trim()
          const phone = body?.phone?.trim()
          if (!request.user) {
            reply.code(401).send({ message: '未登录' })
            return
          }
          await User.update(
            { displayName: displayName || request.user.username, phone: phone || null },
            { where: { id: request.user.id } }
          )
          const updated = await User.findByPk(request.user.id)
          ok(reply, {
            id: updated?.id,
            username: updated?.username,
            email: updated?.email,
            displayName: updated?.displayName ?? updated?.username,
            phone: updated?.phone ?? '',
          })
        })

        authedApp.get('/orders', async (request, reply) => {
          const orders = await Order.findAll({
            where: { userId: request.user?.id },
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

        authedApp.get('/orders/:publicId', async (request, reply) => {
          const { publicId } = request.params as { publicId: string }
          const order = await Order.findOne({
            where: { publicId, userId: request.user?.id },
            include: [
              {
                model: OrderItem,
                as: 'items',
                include: [{ model: Product, as: 'product' }],
              },
            ],
          })
          if (!order) {
            reply.code(404).send({ message: '订单不存在' })
            return
          }
          ok(reply, order)
        })

        authedApp.post('/orders', async (request, reply) => {
          const body = request.body as {
            items?: Array<{ productId: number; quantity: number }>
            customerName: string
            customerPhone: string
            customerAddress: string
            deliveryMethod: string
          }

          if (!body.customerName || !body.customerPhone) {
            reply.code(400).send({ message: '请填写姓名和手机号' })
            return
          }

          if (body.deliveryMethod === DELIVERY_METHOD.delivery && !body.customerAddress) {
            reply.code(400).send({ message: '邮寄订单需要填写收货地址' })
            return
          }

          if (![DELIVERY_METHOD.delivery, DELIVERY_METHOD.pickup].includes(body.deliveryMethod as any)) {
            reply.code(400).send({ message: '配送方式不正确' })
            return
          }

          const transaction = await sequelize.transaction()
          try {
            const items = body.items ?? []
            if (!items.length) {
              await transaction.rollback()
              reply.code(400).send({ message: '订单信息不完整' })
              return
            }

            let totalAmount = 0
            const orderItems: Array<{ productId: number; quantity: number; price: number }> = []

            for (const item of items) {
              const productId = Number(item.productId)
              const quantity = Number(item.quantity)
              if (
                !Number.isInteger(productId) ||
                productId <= 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
              ) {
                await transaction.rollback()
                reply.code(400).send({ message: '商品数量不正确' })
                return
              }
              const product = await Product.findByPk(productId, { transaction })
              if (!product || !product.isActive) {
                await transaction.rollback()
                reply.code(404).send({ message: '商品不存在或已下架' })
                return
              }
              if (product.stock < quantity) {
                await transaction.rollback()
                reply.code(400).send({ message: '库存不足' })
                return
              }
              const price = Number(product.price)
              totalAmount += price * quantity
              orderItems.push({ productId: product.id, quantity, price })
            }

            const order = await Order.create(
              {
                publicId: randomUUID(),
                status: ORDER_STATUS.pending,
                totalAmount,
                userId: request.user?.id,
                customerName: body.customerName,
                customerPhone: body.customerPhone,
                customerAddress: body.deliveryMethod === DELIVERY_METHOD.pickup ? '自提' : body.customerAddress,
                deliveryMethod: body.deliveryMethod,
              },
              { transaction }
            )

            for (const item of orderItems) {
              await OrderItem.create(
                {
                  orderId: order.id,
                  productId: item.productId,
                  quantity: item.quantity,
                  price: item.price,
                },
                { transaction }
              )
              const product = await Product.findByPk(item.productId, { transaction })
              if (product) {
                await product.update({ stock: product.stock - item.quantity }, { transaction })
              }
            }
            await transaction.commit()

            const result = await Order.findByPk(order.id, {
              include: [
                {
                  model: OrderItem,
                  as: 'items',
                  include: [{ model: Product, as: 'product' }],
                },
              ],
            })
            ok(reply, result)
          } catch (error) {
            await transaction.rollback()
            reply.code(500).send({ message: '订单创建失败' })
          }
        })

        authedApp.get('/products', async (request, reply) => {
          const products = await Product.findAll({
            where: { ownerId: request.user?.id },
            include: [{ model: Category, as: 'category' }],
            order: [['createdAt', 'DESC']],
          })
          ok(reply, products)
        })

        authedApp.post('/products', async (request, reply) => {
          const body = request.body as Record<string, any>
          if (!body?.name || !body?.description) {
            reply.code(400).send({ message: '商品信息不完整' })
            return
          }
          const coverFile = parseFile(body.cover)
          const coverUrl = coverFile ? await saveUploadedFile(coverFile) : undefined
          const created = await Product.create({
            name: body.name,
            description: body.description,
            price: Number(body.price ?? 0),
            stock: Number(body.stock ?? 0),
            categoryId: body.categoryId ? Number(body.categoryId) : null,
            coverUrl,
            isActive: false,
            status: PRODUCT_STATUS.pending,
            ownerId: request.user?.id,
          })
          ok(reply, created)
        })

        authedApp.put('/products/:id', async (request, reply) => {
          const { id } = request.params as { id: string }
          const body = request.body as Record<string, any>
          const product = await Product.findOne({
            where: { id, ownerId: request.user?.id },
          })
          if (!product) {
            reply.code(404).send({ message: '商品不存在' })
            return
          }

          const coverFile = parseFile(body.cover)
          const updateData: Record<string, any> = {}
          const nextName = body.name ?? product.name
          const nextDescription = body.description ?? product.description
          const nextPrice = body.price !== undefined ? Number(body.price) : product.price
          const nextCategoryId =
            body.categoryId !== undefined ? Number(body.categoryId) || null : product.categoryId
          const nextCoverUrl = coverFile ? await saveUploadedFile(coverFile) : product.coverUrl
          const nextStock = body.stock !== undefined ? Number(body.stock) : product.stock
          const nextIsActive =
            body.isActive !== undefined ? body.isActive === true || body.isActive === 'true' : product.isActive

          const coreChanged =
            nextName !== product.name ||
            nextDescription !== product.description ||
            Number(nextPrice) !== Number(product.price) ||
            Number(nextCategoryId || 0) !== Number(product.categoryId || 0) ||
            nextCoverUrl !== product.coverUrl

          updateData.name = nextName
          updateData.description = nextDescription
          updateData.price = nextPrice
          updateData.categoryId = nextCategoryId
          updateData.coverUrl = nextCoverUrl
          updateData.stock = nextStock

          if (product.status === PRODUCT_STATUS.approved) {
            if (coreChanged) {
              updateData.status = PRODUCT_STATUS.pending
              updateData.isActive = false
              updateData.rejectReason = null
              updateData.reviewedBy = null
              updateData.reviewedAt = null
            } else if (nextIsActive === false) {
              updateData.isActive = false
            } else if (product.isActive === false && nextIsActive === true) {
              updateData.status = PRODUCT_STATUS.pending
              updateData.isActive = false
              updateData.rejectReason = null
              updateData.reviewedBy = null
              updateData.reviewedAt = null
            }
          } else {
            updateData.status = PRODUCT_STATUS.pending
            updateData.isActive = false
            updateData.rejectReason = null
            updateData.reviewedBy = null
            updateData.reviewedAt = null
          }

          await product.update(updateData)
          const updated = await Product.findByPk(product.id, {
            include: [{ model: Category, as: 'category' }],
          })
          ok(reply, updated)
        })
      })
    },
    { prefix: '/user' }
  )
}
