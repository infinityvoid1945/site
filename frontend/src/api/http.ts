import axios from 'axios'
import { getAdminToken, getUserToken } from '@/utils/auth'

const apiBase = import.meta.env.VITE_API_BASE || '/api'

export const http = axios.create({
  baseURL: apiBase,
  timeout: 15000,
})

http.interceptors.request.use((config) => {
  if (config.url?.startsWith('/admin')) {
    const token = getAdminToken()
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  if (config.url?.startsWith('/user')) {
    const token = getUserToken()
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})
