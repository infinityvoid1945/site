import { http } from './http'
import type {
  Category,
  ContentBlock,
  DonationQr,
  Order,
  Product,
  SettingMap,
  DashboardStats,
  AdminUser,
} from '@/types/models'

export const adminLogin = async (payload: { username: string; password: string }) => {
  const { data } = await http.post<{ data: { token: string } }>('/admin/login', payload)
  return data.data
}

export const fetchAdminContent = async () => {
  const { data } = await http.get<{ data: ContentBlock[] }>('/admin/content')
  return data.data
}

export const updateAdminContent = async (payload: ContentBlock[]) => {
  const { data } = await http.put<{ data: ContentBlock[] }>('/admin/content', payload)
  return data.data
}

export const fetchCategories = async () => {
  const { data } = await http.get<{ data: Category[] }>('/admin/categories')
  return data.data
}

export const createCategory = async (payload: { name: string; description?: string }) => {
  const { data } = await http.post<{ data: Category }>('/admin/categories', payload)
  return data.data
}

export const updateCategory = async (id: number, payload: { name: string; description?: string }) => {
  const { data } = await http.put<{ data: Category }>(`/admin/categories/${id}`, payload)
  return data.data
}

export const deleteCategory = async (id: number) => {
  await http.delete(`/admin/categories/${id}`)
}

export const fetchProductsAdmin = async (status?: string) => {
  const params = status ? { status } : undefined
  const { data } = await http.get<{ data: Product[] }>('/admin/products', { params })
  return data.data
}

export const reviewProductAdmin = async (id: number, payload: { status: string; rejectReason?: string }) => {
  const { data } = await http.post<{ data: Product }>(`/admin/products/${id}/review`, payload)
  return data.data
}

export const fetchOrdersAdmin = async () => {
  const { data } = await http.get<{ data: Order[] }>('/admin/orders')
  return data.data
}

export const updateOrderStatus = async (id: number, status: string) => {
  const { data } = await http.patch<{ data: Order }>(`/admin/orders/${id}/status`, { status })
  return data.data
}

export const fetchDonationQrAdmin = async () => {
  const { data } = await http.get<{ data: DonationQr }>('/admin/donation-qr')
  return data.data
}

export const updateDonationQrAdmin = async (payload: FormData) => {
  const { data } = await http.put<{ data: DonationQr }>('/admin/donation-qr', payload)
  return data.data
}

export const fetchPaymentQrAdmin = async () => {
  const { data } = await http.get<{ data: DonationQr }>('/admin/payment-qr')
  return data.data
}

export const updatePaymentQrAdmin = async (payload: FormData) => {
  const { data } = await http.put<{ data: DonationQr }>('/admin/payment-qr', payload)
  return data.data
}

export const fetchAdminSettings = async () => {
  const { data } = await http.get<{ data: SettingMap }>('/admin/settings')
  return data.data
}

export const updateAdminSettings = async (payload: SettingMap) => {
  const { data } = await http.post<{ data: { message: string } }>('/admin/settings', payload)
  return data.data
}

export const updateAdminPassword = async (payload: { password: string }) => {
  const { data } = await http.post<{ data: { message: string } }>('/admin/password', payload)
  return data.data
}

export const fetchAdminDashboard = async () => {
  const { data } = await http.get<{ data: DashboardStats }>('/admin/dashboard')
  return data.data
}

export const fetchAdminUsers = async (keyword?: string) => {
  const params = keyword ? { keyword } : undefined
  const { data } = await http.get<{ data: AdminUser[] }>('/admin/users', { params })
  return data.data
}

export const updateAdminUserStatus = async (id: number, isActive: boolean) => {
  const { data } = await http.patch<{ data: AdminUser }>(`/admin/users/${id}/status`, { isActive })
  return data.data
}
