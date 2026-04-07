<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchOrdersAdmin, updateOrderStatus } from '@/api/admin'
import type { Order } from '@/types/models'
import { useI18n } from 'vue-i18n'

const orders = ref<Order[]>([])
const loading = ref(true)
const saving = ref(false)
const { t } = useI18n()

const statusOptions = computed(() => [
  { label: t('status.order.pending'), value: '待确认支付' },
  { label: t('status.order.confirmed'), value: '已确认' },
  { label: t('status.order.completed'), value: '已发货/已完成' },
])

const loadOrders = async () => {
  loading.value = true
  try {
    orders.value = await fetchOrdersAdmin()
  } finally {
    loading.value = false
  }
}

const handleStatusChange = async (order: Order, status: string) => {
  saving.value = true
  try {
    const updated = await updateOrderStatus(order.id, status)
    orders.value = orders.value.map((item) => (item.id === updated.id ? updated : item))
  } finally {
    saving.value = false
  }
}

onMounted(loadOrders)
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <div>
      <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.orders.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.orders.desc') }}</p>
    </div>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.orders.loading') }}</div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="order in orders" :key="order.id" class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.orders.orderNo') }}：{{ order.publicId }}</div>
          <select
            class="rounded-xl border border-brand-mist px-3 py-2 text-xs"
            :value="order.status"
            :disabled="saving"
            @change="handleStatusChange(order, ($event.target as HTMLSelectElement).value)"
          >
            <option v-for="item in statusOptions" :key="item.value" :value="item.value">
              {{ item.label }}
            </option>
          </select>
        </div>
        <div class="mt-3 grid gap-2 text-xs text-brand-stone/60 md:grid-cols-2">
          <div>{{ $t('admin.orders.name') }}：{{ order.customerName }}</div>
          <div>{{ $t('admin.orders.phone') }}：{{ order.customerPhone }}</div>
          <div>{{ $t('admin.orders.delivery') }}：{{ order.deliveryMethod === 'pickup' ? $t('delivery.pickup') : $t('delivery.delivery') }}</div>
          <div>{{ $t('admin.orders.address') }}：{{ order.customerAddress }}</div>
        </div>
        <div class="mt-3 text-xs text-brand-stone/60">
          {{ $t('admin.orders.amount') }}：<span class="font-semibold text-brand-stone">¥ {{ order.totalAmount.toFixed(2) }}</span>
        </div>
        <div v-if="order.items?.length" class="mt-4 rounded-xl bg-brand-mist p-3 text-xs text-brand-stone/70">
          <div class="text-xs font-semibold text-brand-stone">{{ $t('admin.orders.items') }}</div>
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
