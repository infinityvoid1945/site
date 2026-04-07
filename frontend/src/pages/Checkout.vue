<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { fetchPaymentQr, fetchSettings } from '@/api/public'
import { createUserOrder } from '@/api/user'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import type { DonationQr, Order } from '@/types/models'
import { useI18n } from 'vue-i18n'

const cartStore = useCartStore()
const userStore = useUserStore()
const { t } = useI18n()
const paymentQr = ref<DonationQr | null>(null)
const paymentInfo = ref('')
const loading = ref(true)
const submitting = ref(false)
const orderResult = ref<Order | null>(null)
const errors = ref<string[]>([])

const form = reactive({
  customerName: '',
  customerPhone: '',
  customerAddress: '',
  deliveryMethod: 'delivery' as 'delivery' | 'pickup',
})

const totalAmount = computed(() => cartStore.cartTotal)
const isLoggedIn = computed(() => userStore.isLoggedIn)

const loadData = async () => {
  loading.value = true
  try {
    cartStore.loadCart()
    const [qr, settings] = await Promise.all([fetchPaymentQr(), fetchSettings()])
    paymentQr.value = qr
    paymentInfo.value = settings.payment_info ?? ''
  } catch (error) {
    paymentQr.value = null
    paymentInfo.value = ''
  } finally {
    loading.value = false
  }
}

const validateForm = () => {
  const result: string[] = []
  if (!form.customerName.trim()) result.push(t('checkout.errorName'))
  if (!form.customerPhone.trim()) result.push(t('checkout.errorPhone'))
  if (form.deliveryMethod === 'delivery' && !form.customerAddress.trim()) {
    result.push(t('checkout.errorAddress'))
  }
  errors.value = result
  return result.length === 0
}

const handleSubmit = async () => {
  if (!isLoggedIn.value) {
    errors.value = [t('checkout.errorLogin')]
    return
  }
  if (!validateForm()) return
  if (cartStore.items.length === 0) {
    errors.value = [t('checkout.errorEmpty')]
    return
  }
  submitting.value = true
  try {
    orderResult.value = await createUserOrder({
      items: cartStore.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      customerAddress: form.deliveryMethod === 'delivery' ? form.customerAddress : '自提',
      deliveryMethod: form.deliveryMethod,
    })
    cartStore.clearCart()
  } finally {
    submitting.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <div class="eco-page">
    <div class="eco-kicker">{{ $t('checkout.kicker') }}</div>
    <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('checkout.title') }}</h1>
    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('checkout.loading') }}</div>
    <div v-else class="mt-6 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
      <div class="eco-panel p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('checkout.orderInfo') }}</div>
        <div v-if="!isLoggedIn" class="eco-empty mt-4 p-4 text-sm">
          {{ $t('checkout.needLogin') }}
          <RouterLink to="/account/login" class="ml-2 font-semibold text-brand-ocean">{{ $t('checkout.goLogin') }}</RouterLink>
        </div>
        <div v-if="cartStore.items.length === 0" class="eco-empty mt-4 p-4 text-sm">
          {{ $t('checkout.cartEmpty') }}
        </div>
        <div v-else class="mt-4 space-y-3 rounded-2xl border border-brand-mist/80 bg-brand-mist/25 p-4">
          <div v-for="item in cartStore.items" :key="item.productId" class="flex justify-between text-sm">
            <div>
              <div class="font-semibold text-brand-stone">{{ item.productName }}</div>
              <div class="text-xs text-brand-stone/60">¥ {{ Number(item.price).toFixed(2) }} × {{ item.quantity }}</div>
            </div>
            <div class="text-brand-deep">¥ {{ (Number(item.price) * item.quantity).toFixed(2) }}</div>
          </div>
        </div>

        <div class="mt-6 space-y-4 text-sm text-brand-stone/74">
          <label class="flex flex-col gap-2">
            <span>{{ $t('checkout.name') }}</span>
            <input v-model="form.customerName" class="eco-input" />
          </label>
          <label class="flex flex-col gap-2">
            <span>{{ $t('checkout.phone') }}</span>
            <input v-model="form.customerPhone" class="eco-input" />
          </label>
          <label class="flex flex-col gap-2">
            <span>{{ $t('checkout.delivery') }}</span>
            <select v-model="form.deliveryMethod" class="eco-select">
              <option value="delivery">{{ $t('checkout.deliveryShip') }}</option>
              <option value="pickup">{{ $t('checkout.pickup') }}</option>
            </select>
          </label>
          <label v-if="form.deliveryMethod === 'delivery'" class="flex flex-col gap-2">
            <span>{{ $t('checkout.address') }}</span>
            <input v-model="form.customerAddress" class="eco-input" />
          </label>
        </div>

        <div v-if="errors.length" class="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          <div v-for="item in errors" :key="item">· {{ item }}</div>
        </div>

        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-brand-stone/70">{{ $t('checkout.total') }}</div>
          <div class="text-xl font-semibold text-brand-deep">¥ {{ totalAmount.toFixed(2) }}</div>
        </div>

        <button
          class="eco-btn-primary eco-focus-ring mt-6 w-full px-6 py-3 text-sm disabled:opacity-60"
          :disabled="submitting || !isLoggedIn"
          @click="handleSubmit"
        >
          {{ submitting ? $t('checkout.submitting') : $t('checkout.submit') }}
        </button>
      </div>

      <div class="eco-panel p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('checkout.payment') }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/74">
          {{ paymentInfo || $t('checkout.paymentDefault') }}
        </p>
        <div class="mt-5 flex h-60 items-center justify-center rounded-2xl border border-dashed border-brand-mist/85 bg-brand-mist/32">
          <img
            v-if="paymentQr?.imageUrl"
            :src="paymentQr.imageUrl"
            :alt="paymentQr.title"
            class="h-52 w-52 rounded-2xl object-cover"
          />
          <div v-else class="text-sm text-brand-stone/60">{{ $t('checkout.qrEmpty') }}</div>
        </div>

        <div v-if="orderResult" class="mt-6 rounded-2xl border border-brand-mist/80 bg-brand-mist/45 p-4 text-sm text-brand-stone/76">
          <div class="font-semibold text-brand-stone">{{ $t('checkout.orderCreated') }}</div>
          <div class="mt-2">{{ $t('checkout.orderNo') }}：{{ orderResult.publicId }}</div>
          <div class="mt-2">
            {{ $t('checkout.orderLink') }}：
            <RouterLink :to="`/order?code=${orderResult.publicId}`" class="text-brand-ocean">
              {{ $t('checkout.orderLink') }}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
