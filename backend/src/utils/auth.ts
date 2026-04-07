import jwt from 'jsonwebtoken'
import { env } from '../config.js'

export const signAdminToken = (payload: { id: number; username: string }) => {
  return jwt.sign({ ...payload, role: 'admin' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  })
}

export const verifyAdminToken = (token: string) => {
  const decoded = jwt.verify(token, env.jwtSecret) as { id: number; username: string; role?: string }
  if (decoded.role && decoded.role !== 'admin') {
    throw new Error('invalid role')
  }
  return { id: decoded.id, username: decoded.username }
}

export const signUserToken = (payload: { id: number; username: string }) => {
  return jwt.sign({ ...payload, role: 'user' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  })
}

export const verifyUserToken = (token: string) => {
  const decoded = jwt.verify(token, env.jwtSecret) as { id: number; username: string; role?: string }
  if (decoded.role && decoded.role !== 'user') {
    throw new Error('invalid role')
  }
  return { id: decoded.id, username: decoded.username }
}
