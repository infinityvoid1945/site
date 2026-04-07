import { Sequelize } from 'sequelize'
import { env } from '../config.js'
import { initModels } from '../models/index.js'
import { seedInitialData } from './seed.js'

export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: 'mysql',
  logging: false,
})

export const initDb = async () => {
  initModels(sequelize)
  await sequelize.authenticate()
  await sequelize.sync({ alter: true })
  await seedInitialData()
}
