<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { fetchUserOrderDetail } from '@/api/user'
import { useUserStore } from '@/stores/user'
import type { Order } from '@/types/models'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const userStore = useUserStore()
const { t } = useI18n()
const code = ref((route.query.code as string) ?? '')
const loading = ref(false)
const order = ref<Order | null>(null)
const error = ref('')
const needLogin = ref(false)

const handleLookup = async () => {
  if (!userStore.isLoggedIn) {
    needLogin.value = true
    return
  }
  needLogin.value = false
  if (!code.value.trim()) {
    error.value = t('orderLookup.placeholder')
    return
  }
  error.value = ''
  loading.value = true
  try {
    order.value = await fetchUserOrderDetail(code.value.trim())
  } catch (err) {
    order.value = null
    error.value = t('orderLookup.notFound')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (code.value) {
    handleLookup()
  }
})

const formatOrderStatus = (status: string) => {
  if (status === '待确认支付') return t('status.order.pending')
  if (status === '已确认') return t('status.order.confirmed')
  if (status === '已发货/已完成') return t('status.order.completed')
  return status
}
</script>

<template>
  <div class="eco-page max-w-4xl">
    <div class="eco-kicker">{{ $t('orderLookup.kicker') }}</div>
    <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('orderLookup.title') }}</h1>
    <p class="mt-4 text-sm leading-8 text-brand-stone/74 sm:text-base">{{ $t('orderLookup.desc') }}</p>

    <div class="eco-panel mt-8 p-6">
      <div class="flex flex-col gap-4 md:flex-row">
        <input
          v-model="code"
          :placeholder="$t('orderLookup.placeholder')"
          class="eco-input flex-1"
        />
        <button
          class="eco-btn-primary eco-focus-ring w-full px-6 py-3 text-sm md:w-auto"
          :disabled="loading"
          @click="handleLookup"
        >
          {{ loading ? $t('orderLookup.searching') : $t('orderLookup.search') }}
        </button>
      </div>
      <div v-if="needLogin" class="mt-4 text-sm text-red-600">
        {{ $t('orderLookup.needLogin') }}
        <RouterLink to="/account/login" class="ml-2 text-brand-ocean">{{ $t('orderLookup.goLogin') }}</RouterLink>
      </div>
      <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>
    </div>

    <div v-if="order" class="eco-panel mt-8 p-6">
      <div class="flex items-center justify-between">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('checkout.orderNo') }}：{{ order.publicId }}</div>
        <div class="rounded-full bg-brand-mist/70 px-3 py-1 text-xs font-semibold text-brand-deep">{{ formatOrderStatus(order.status) }}</div>
      </div>
      <div class="mt-4 grid gap-4 text-sm text-brand-stone/74 md:grid-cols-2">
        <div>{{ $t('checkout.name') }}：{{ order.customerName }}</div>
        <div>{{ $t('checkout.phone') }}：{{ order.customerPhone }}</div>
        <div>{{ $t('checkout.delivery') }}：{{ order.deliveryMethod === 'pickup' ? $t('delivery.pickup') : $t('delivery.delivery') }}</div>
        <div>{{ $t('checkout.address') }}：{{ order.customerAddress }}</div>
      </div>
      <div class="mt-6 text-sm text-brand-stone/70">
        {{ $t('user.orders.amount') }}：<span class="font-semibold text-brand-deep">¥ {{ order.totalAmount.toFixed(2) }}</span>
      </div>
      <div v-if="order.items?.length" class="mt-6 rounded-2xl border border-brand-mist/75 bg-brand-mist/45 p-4 text-sm text-brand-stone/74">
        <div class="font-semibold text-brand-stone">{{ $t('user.orders.items') }}</div>
        <div v-for="item in order.items" :key="item.productId" class="mt-2 flex items-center justify-between">
          <div>
            <span class="font-semibold text-brand-stone">{{ item.product?.name ?? t('common.productFallback', { id: item.productId }) }}</span>
            <span class="ml-2 text-xs text-brand-stone/60">× {{ item.quantity }}</span>
          </div>
          <div>¥ {{ (Number(item.price) * item.quantity).toFixed(2) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
