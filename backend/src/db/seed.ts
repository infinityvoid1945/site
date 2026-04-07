import bcrypt from 'bcryptjs'
import { env } from '../config.js'
import { Admin, ContentBlock, QrCode, Setting } from '../models/index.js'

export const seedInitialData = async () => {
  const adminCount = await Admin.count()
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(env.admin.password, 10)
    await Admin.create({
      username: env.admin.username,
      passwordHash,
    })
  }

  const contentCount = await ContentBlock.count()
  if (contentCount === 0) {
    await ContentBlock.bulkCreate([
      {
        key: 'home_mission',
        title: '用一件手作，连接校园与自然',
        body: 'SCLS 通过环保手作与自然教育，让更多同学参与可持续生活。每一次购买都将转化为对生态的真实支持。',
      },
      {
        key: 'about_intro',
        title: 'SCLS Sustainable Development Club',
        body: '我们是一群关注可持续发展的学生，设计环保产品、组织校园行动，并把收益捐赠给 Roots & Shoots。',
      },
    ])
  }

  const qrCount = await QrCode.count()
  if (qrCount === 0) {
    await QrCode.bulkCreate([
      {
        type: 'donation',
        title: '捐款二维码',
        imageUrl: '',
        note: '请扫码捐款，感谢你的支持。',
      },
      {
        type: 'payment',
        title: '商品收款二维码',
        imageUrl: '',
        note: '订单提交后请扫码支付，我们会手动确认。',
      },
    ])
  }

  const settingCount = await Setting.count()
  if (settingCount === 0) {
    await Setting.bulkCreate([
      { key: 'site_name', value: 'SCLS Sustainable Development Club' },
      { key: 'contact_wechat', value: '' },
      { key: 'contact_email', value: 'contact@scls.club' },
      { key: 'payment_info', value: '提交订单后请扫码付款，我们会手动确认后更新状态。' },
    ])
  }
}
