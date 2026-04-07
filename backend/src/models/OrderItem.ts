import { DataTypes, Model, Sequelize } from 'sequelize'

export class OrderItem extends Model {
  declare id: number
  declare orderId: number
  declare productId: number
  declare quantity: number
  declare price: number
}

export const initOrderItem = (sequelize: Sequelize) => {
  OrderItem.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      orderId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
      productId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        get() {
          const raw = this.getDataValue('price')
          return raw === null ? 0 : Number(raw)
        },
      },
    },
    {
      sequelize,
      tableName: 'order_items',
    }
  )
}
