import { DataTypes, Model, Sequelize } from 'sequelize'

export class ContentBlock extends Model {
  declare id: number
  declare key: string
  declare title: string
  declare body: string
  declare imageUrl?: string
}

export const initContentBlock = (sequelize: Sequelize) => {
  ContentBlock.init(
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
      title: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      body: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: 'content_blocks',
    }
  )
}
