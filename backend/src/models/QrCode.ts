import { DataTypes, Model, Sequelize } from 'sequelize'

export class QrCode extends Model {
  declare id: number
  declare type: 'donation' | 'payment'
  declare title: string
  declare imageUrl: string
  declare note?: string
}

export const initQrCode = (sequelize: Sequelize) => {
  QrCode.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      type: {
        type: DataTypes.ENUM('donation', 'payment'),
        allowNull: false,
        unique: true,
      },
      title: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: '',
      },
      note: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: 'qr_codes',
    }
  )
}
