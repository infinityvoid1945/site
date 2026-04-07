import { DataTypes, Model, Sequelize } from 'sequelize'

export class Order extends Model {
  declare id: number
  declare publicId: string
  declare status: string
  declare totalAmount: number
  declare userId?: number
  declare customerName: string
  declare customerPhone: string
  declare customerAddress: string
  declare deliveryMethod: string
  declare createdAt: Date
  declare updatedAt: Date
}

export const initOrder = (sequelize: Sequelize) => {
  Order.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      publicId: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true,
      },
      status: {
        type: DataTypes.STRING(32),
        allowNull: false,
      },
      totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        get() {
          const raw = this.getDataValue('totalAmount')
          return raw === null ? 0 : Number(raw)
        },
      },
      userId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      customerName: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      customerPhone: {
        type: DataTypes.STRING(40),
        allowNull: false,
      },
      customerAddress: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      deliveryMethod: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: 'orders',
    }
  )
}
