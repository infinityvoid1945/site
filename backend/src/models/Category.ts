import { DataTypes, Model, Sequelize } from 'sequelize'

export class Category extends Model {
  declare id: number
  declare name: string
  declare description?: string
}

export const initCategory = (sequelize: Sequelize) => {
  Category.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: 'categories',
    }
  )
}
