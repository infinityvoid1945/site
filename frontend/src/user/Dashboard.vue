<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchUserOrders } from '@/api/user'
import type { Order } from '@/types/models'

const loading = ref(true)
const orders = ref<Order[]>([])

const loadOrders = async () => {
  loading.value = true
  try {
    orders.value = await fetchUserOrders()
  } finally {
    loading.value = false
  }
}

const totalOrders = computed(() => orders.value.length)
const pendingOrders = computed(() => orders.value.filter((item) => item.status === '待确认支付').length)
const totalAmount = computed(() =>
  orders.value.reduce((sum, item) => sum + Number(item.totalAmount), 0)
)

onMounted(loadOrders)
</script>

<template>
  <div>
    <h2 class="title-display text-3xl text-brand-stone">{{ $t('user.dashboard.title') }}</h2>
    <p class="mt-2 text-sm text-brand-stone/64">{{ $t('user.dashboard.desc') }}</p>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('user.dashboard.loading') }}</div>
    <div v-else class="mt-6 grid gap-4 md:grid-cols-3">
      <div class="eco-grid-card p-5">
        <div class="text-xs text-brand-stone/60">{{ $t('user.dashboard.totalOrders') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-stone">{{ totalOrders }}</div>
      </div>
      <div class="eco-grid-card p-5">
        <div class="text-xs text-brand-stone/60">{{ $t('user.dashboard.pending') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-deep">{{ pendingOrders }}</div>
      </div>
      <div class="eco-grid-card p-5">
        <div class="text-xs text-brand-stone/60">{{ $t('user.dashboard.totalAmount') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-ocean">¥ {{ totalAmount.toFixed(2) }}</div>
      </div>
    </div>

    <div class="mt-8 grid gap-4 md:grid-cols-2">
      <RouterLink
        to="/account/orders"
        class="eco-grid-card p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="text-sm font-semibold text-brand-stone">{{ $t('user.dashboard.cardOrders') }}</div>
        <div class="mt-2 text-xs leading-6 text-brand-stone/64">{{ $t('user.dashboard.cardOrdersDesc') }}</div>
      </RouterLink>
      <RouterLink
        to="/account/products"
        class="eco-grid-card p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="text-sm font-semibold text-brand-stone">{{ $t('user.dashboard.cardProducts') }}</div>
        <div class="mt-2 text-xs leading-6 text-brand-stone/64">{{ $t('user.dashboard.cardProductsDesc') }}</div>
      </RouterLink>
      <RouterLink
        to="/cart"
        class="eco-grid-card p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="text-sm font-semibold text-brand-stone">{{ $t('user.dashboard.cardCart') }}</div>
        <div class="mt-2 text-xs leading-6 text-brand-stone/64">{{ $t('user.dashboard.cardCartDesc') }}</div>
      </RouterLink>
      <RouterLink
        to="/shop"
        class="eco-grid-card p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="text-sm font-semibold text-brand-stone">{{ $t('user.dashboard.cardShop') }}</div>
        <div class="mt-2 text-xs leading-6 text-brand-stone/64">{{ $t('user.dashboard.cardShopDesc') }}</div>
      </RouterLink>
    </div>
  </div>
</template>
