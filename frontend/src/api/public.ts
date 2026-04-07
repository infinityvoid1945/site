import { http } from './http'
import type { Category, DonationQr, Product } from '@/types/models'
import type { SettingMap } from '@/types/models'

export const fetchDonationQr = async () => {
  const { data } = await http.get<{ data: DonationQr }>('/public/donation-qr')
  return data.data
}

export const fetchPaymentQr = async () => {
  const { data } = await http.get<{ data: DonationQr }>('/public/payment-qr')
  return data.data
}

export const fetchProducts = async () => {
  const { data } = await http.get<{ data: Product[] }>('/public/products')
  return data.data
}

export const fetchPublicCategories = async () => {
  const { data } = await http.get<{ data: Category[] }>('/public/categories')
  return data.data
}

export const fetchProductDetail = async (id: string | number) => {
  const { data } = await http.get<{ data: Product }>(`/public/products/${id}`)
  return data.data
}


export const fetchSettings = async () => {
  const { data } = await http.get<{ data: SettingMap }>('/public/settings')
  return data.data
}
