import { DataTypes, Model, Sequelize } from 'sequelize'

export class Product extends Model {
  declare id: number
  declare name: string
  declare description: string
  declare price: number
  declare stock: number
  declare coverUrl?: string
  declare isActive: boolean
  declare categoryId?: number
  declare status: string
  declare ownerId?: number
  declare rejectReason?: string
  declare reviewedBy?: number
  declare reviewedAt?: Date
}

export const initProduct = (sequelize: Sequelize) => {
  Product.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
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
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      coverUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      categoryId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'pending',
      },
      ownerId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      rejectReason: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      reviewedBy: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      reviewedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: 'products',
    }
  )
}
