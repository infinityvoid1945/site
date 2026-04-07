import { http } from './http'
import type { Order, Product, UserProfile } from '@/types/models'

export const registerUser = async (payload: {
  username: string
  email: string
  password: string
  displayName?: string
  phone?: string
  captchaId: string
  captchaAnswer: string | number
}) => {
  const { data } = await http.post<{ data: { token: string } }>('/user/register', payload)
  return data.data
}

export const loginUser = async (payload: { account: string; password: string }) => {
  const { data } = await http.post<{ data: { token: string } }>('/user/login', payload)
  return data.data
}

export const fetchCaptcha = async () => {
  const { data } = await http.get<{ data: { id: string; image: string } }>('/user/captcha')
  return data.data
}

export const fetchUserProfile = async () => {
  const { data } = await http.get<{ data: UserProfile }>('/user/profile')
  return data.data
}

export const updateUserProfile = async (payload: { displayName: string; phone?: string }) => {
  const { data } = await http.put<{ data: UserProfile }>('/user/profile', payload)
  return data.data
}

export const fetchUserOrders = async () => {
  const { data } = await http.get<{ data: Order[] }>('/user/orders')
  return data.data
}

export const fetchUserOrderDetail = async (publicId: string) => {
  const { data } = await http.get<{ data: Order }>(`/user/orders/${publicId}`)
  return data.data
}

export const createUserOrder = async (payload: {
  items: Array<{ productId: number; quantity: number }>
  customerName: string
  customerPhone: string
  customerAddress: string
  deliveryMethod: 'pickup' | 'delivery'
}) => {
  const { data } = await http.post<{ data: Order }>('/user/orders', payload)
  return data.data
}

export const fetchUserProducts = async () => {
  const { data } = await http.get<{ data: Product[] }>('/user/products')
  return data.data
}

export const createUserProduct = async (payload: FormData) => {
  const { data } = await http.post<{ data: Product }>('/user/products', payload)
  return data.data
}

export const updateUserProduct = async (id: number, payload: FormData) => {
  const { data } = await http.put<{ data: Product }>(`/user/products/${id}`, payload)
  return data.data
}
