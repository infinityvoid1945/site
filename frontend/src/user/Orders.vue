<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchUserOrders } from '@/api/user'
import type { Order } from '@/types/models'
import { useI18n } from 'vue-i18n'

const loading = ref(true)
const orders = ref<Order[]>([])
const { t } = useI18n()

const loadOrders = async () => {
  loading.value = true
  try {
    orders.value = await fetchUserOrders()
  } finally {
    loading.value = false
  }
}

onMounted(loadOrders)

const formatOrderStatus = (status: string) => {
  if (status === '待确认支付') return t('status.order.pending')
  if (status === '已确认') return t('status.order.confirmed')
  if (status === '已发货/已完成') return t('status.order.completed')
  return status
}
</script>

<template>
  <div>
    <div>
      <h2 class="title-display text-3xl text-brand-stone">{{ $t('user.orders.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/62">{{ $t('user.orders.desc') }}</p>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('common.loading') }}</div>
    <div v-else-if="orders.length === 0" class="eco-empty mt-6 p-6 text-sm">
      {{ $t('user.orders.empty') }}
    </div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="order in orders" :key="order.id" class="eco-panel p-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="text-sm font-semibold text-brand-stone">{{ $t('user.orders.orderNo') }}：{{ order.publicId }}</div>
          <div class="rounded-full bg-brand-mist/70 px-3 py-1 text-xs font-semibold text-brand-deep">{{ formatOrderStatus(order.status) }}</div>
        </div>
        <div class="mt-3 grid gap-2 text-xs text-brand-stone/72 md:grid-cols-2">
          <div>{{ $t('user.orders.name') }}：{{ order.customerName }}</div>
          <div>{{ $t('user.orders.phone') }}：{{ order.customerPhone }}</div>
          <div>{{ $t('user.orders.delivery') }}：{{ order.deliveryMethod === 'pickup' ? $t('delivery.pickup') : $t('delivery.delivery') }}</div>
          <div>{{ $t('user.orders.address') }}：{{ order.customerAddress }}</div>
        </div>
        <div class="mt-3 text-xs text-brand-stone/70">
          {{ $t('user.orders.amount') }}：<span class="font-semibold text-brand-deep">¥ {{ order.totalAmount.toFixed(2) }}</span>
        </div>
        <div v-if="order.items?.length" class="mt-4 rounded-xl border border-brand-mist/80 bg-brand-mist/45 p-3 text-xs text-brand-stone/72">
          <div class="text-xs font-semibold text-brand-stone">{{ $t('user.orders.items') }}</div>
          <div v-for="item in order.items" :key="item.productId" class="mt-2 flex items-center justify-between">
            <div>
              <span class="font-semibold text-brand-stone">{{ item.product?.name ?? t('common.productFallback', { id: item.productId }) }}</span>
              <span class="ml-2 text-brand-stone/60">× {{ item.quantity }}</span>
            </div>
            <div>¥ {{ (Number(item.price) * item.quantity).toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
