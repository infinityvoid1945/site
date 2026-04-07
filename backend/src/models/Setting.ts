import { DataTypes, Model, Sequelize } from 'sequelize'

export class Setting extends Model {
  declare id: number
  declare key: string
  declare value: string
}

export const initSetting = (sequelize: Sequelize) => {
  Setting.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      key: {
        type: DataTypes.STRING(80),
        allowNull: false,
        unique: true,
      },
      value: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: 'settings',
    }
  )
}
