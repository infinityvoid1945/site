import { DataTypes, Model, Sequelize } from 'sequelize'

export class Admin extends Model {
  declare id: number
  declare username: string
  declare passwordHash: string
  declare createdAt: Date
  declare updatedAt: Date
}

export const initAdmin = (sequelize: Sequelize) => {
  Admin.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      username: {
        type: DataTypes.STRING(64),
        allowNull: false,
        unique: true,
      },
      passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: 'admins',
    }
  )
}
