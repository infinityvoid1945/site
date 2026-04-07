import { defineStore } from 'pinia'

export type CartItem = {
  productId: number
  productName: string
  price: number
  image?: string
  quantity: number
}

const STORAGE_KEY = 'scls_cart_items'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    cartCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: (state) =>
      state.items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
  },
  actions: {
    loadCart() {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        this.items = JSON.parse(raw)
      }
    },
    saveCart() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    addToCart(payload: { productId: number; productName: string; price: number; image?: string }) {
      const existing = this.items.find((item) => item.productId === payload.productId)
      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({ ...payload, quantity: 1 })
      }
      this.saveCart()
    },
    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((value) => value.productId === productId)
      if (!item) return
      if (quantity <= 0) {
        this.items = this.items.filter((value) => value.productId !== productId)
      } else {
        item.quantity = quantity
      }
      this.saveCart()
    },
    removeItem(productId: number) {
      this.items = this.items.filter((value) => value.productId !== productId)
      this.saveCart()
    },
    clearCart() {
      this.items = []
      this.saveCart()
    },
  },
})
