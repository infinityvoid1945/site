import type { Sequelize } from 'sequelize'
import { Admin, initAdmin } from './Admin.js'
import { Category, initCategory } from './Category.js'
import { Product, initProduct } from './Product.js'
import { Order, initOrder } from './Order.js'
import { OrderItem, initOrderItem } from './OrderItem.js'
import { ContentBlock, initContentBlock } from './ContentBlock.js'
import { QrCode, initQrCode } from './QrCode.js'
import { Setting, initSetting } from './Setting.js'
import { User, initUser } from './User.js'

export const initModels = (sequelize: Sequelize) => {
  initAdmin(sequelize)
  initCategory(sequelize)
  initProduct(sequelize)
  initOrder(sequelize)
  initOrderItem(sequelize)
  initContentBlock(sequelize)
  initQrCode(sequelize)
  initSetting(sequelize)
  initUser(sequelize)

  Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' })
  Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' })

  User.hasMany(Product, { foreignKey: 'ownerId', as: 'products' })
  Product.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' })

  Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' })
  OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' })
  OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' })

  User.hasMany(Order, { foreignKey: 'userId', as: 'orders' })
  Order.belongsTo(User, { foreignKey: 'userId', as: 'user' })

  return {
    Admin,
    Category,
    Product,
    Order,
    OrderItem,
    ContentBlock,
    QrCode,
    Setting,
    User,
  }
}

export { Admin, Category, Product, Order, OrderItem, ContentBlock, QrCode, Setting, User }
