export interface Category {
  id: number
  name: string
  description?: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  isActive: boolean
  categoryId?: number
  coverUrl?: string
  category?: Category
  status?: string
  rejectReason?: string
  owner?: UserProfile
}

export interface DonationQr {
  id: number
  title: string
  imageUrl: string
  note?: string
}

export interface ContentBlock {
  id: number
  key: string
  title: string
  body: string
  imageUrl?: string
}

export interface OrderItem {
  productId: number
  quantity: number
  price: number
  product?: Product
}

export interface Order {
  id: number
  publicId: string
  status: string
  totalAmount: number
  customerName: string
  customerPhone: string
  customerAddress: string
  deliveryMethod: string
  items: OrderItem[]
}

export type SettingMap = Record<string, string>

export interface DashboardStats {
  totalOrders: number
  pendingOrders: number
  totalProducts: number
  totalRevenue: number
}

export interface UserProfile {
  id: number
  username: string
  displayName: string
  email: string
  phone?: string
}

export interface AdminUser {
  id: number
  username: string
  displayName: string
  email: string
  phone?: string
  isActive: boolean
  orderCount: number
  productCount: number
  createdAt?: string
}
