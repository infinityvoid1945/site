import { DataTypes, Model, Sequelize } from 'sequelize'

export class User extends Model {
  declare id: number
  declare username: string
  declare email: string
  declare displayName?: string
  declare phone?: string
  declare isActive: boolean
  declare passwordHash: string
  declare createdAt: Date
  declare updatedAt: Date
}

export const initUser = (sequelize: Sequelize) => {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      username: {
        type: DataTypes.STRING(80),
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
      },
      displayName: {
        type: DataTypes.STRING(80),
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      passwordHash: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: 'users',
    }
  )
}
