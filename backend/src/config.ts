import fs from 'node:fs'
import path from 'node:path'
import dotenv from 'dotenv'

dotenv.config()

type ConfigFile = {
  server?: { port?: number; host?: string }
  database?: { host?: string; port?: number; name?: string; user?: string; password?: string }
  jwt?: { secret?: string; expiresIn?: string }
  admin?: { username?: string; password?: string }
  upload?: { dir?: string }
}

const loadConfigFile = (): ConfigFile => {
  const candidates = [
    path.resolve(process.cwd(), 'config/default.json'),
    path.resolve(process.cwd(), '../config/default.json'),
  ]
  const filePath = candidates.find((item) => fs.existsSync(item))
  if (!filePath) return {}
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as ConfigFile
}

const configFile = loadConfigFile()

const pick = (value: string | undefined, fallback?: string) => value ?? fallback ?? ''

export const env = {
  port: Number(process.env.PORT ?? configFile.server?.port ?? 3000),
  host: pick(process.env.HOST, configFile.server?.host ?? '0.0.0.0'),
  jwtSecret: pick(process.env.JWT_SECRET, configFile.jwt?.secret ?? 'please-change-this'),
  jwtExpiresIn: pick(process.env.JWT_EXPIRES_IN, configFile.jwt?.expiresIn ?? '7d'),
  db: {
    host: pick(process.env.DB_HOST, configFile.database?.host ?? '127.0.0.1'),
    port: Number(process.env.DB_PORT ?? configFile.database?.port ?? 3306),
    name: pick(process.env.DB_NAME, configFile.database?.name ?? 'scls'),
    user: pick(process.env.DB_USER, configFile.database?.user ?? 'root'),
    password: pick(process.env.DB_PASSWORD, configFile.database?.password ?? ''),
  },
  uploadDir: pick(process.env.UPLOAD_DIR, configFile.upload?.dir ?? 'uploads'),
  admin: {
    username: pick(process.env.ADMIN_DEFAULT_USER, configFile.admin?.username ?? 'admin'),
    password: pick(process.env.ADMIN_DEFAULT_PASSWORD, configFile.admin?.password ?? 'admin123'),
  },
}
