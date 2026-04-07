import { createWriteStream, promises as fs } from 'node:fs'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import type { MultipartFile } from '@fastify/multipart'
import { env } from '../config.js'

export const ensureUploadDir = async () => {
  await fs.mkdir(env.uploadDir, { recursive: true })
}

export const saveUploadedFile = async (file: MultipartFile) => {
  await ensureUploadDir()
  const ext = path.extname(file.filename || '')
  const filename = `${randomUUID()}${ext}`
  const filepath = path.join(env.uploadDir, filename)
  await pipeline(file.file, createWriteStream(filepath))
  return `/uploads/${filename}`
}
