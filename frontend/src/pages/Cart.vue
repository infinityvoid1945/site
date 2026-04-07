<script setup lang="ts">
import { onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

onMounted(() => {
  cartStore.loadCart()
})
</script>

<template>
  <div class="eco-page">
    <div class="eco-kicker">{{ $t('cart.kicker') }}</div>
    <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('cart.title') }}</h1>

    <div v-if="cartStore.items.length === 0" class="eco-empty mt-8 p-8 text-center">
      <div class="text-sm text-brand-stone/70">{{ $t('cart.empty') }}</div>
      <RouterLink
        to="/shop"
        class="eco-btn-primary eco-focus-ring mt-6 inline-flex px-6 py-3 text-sm"
      >
        {{ $t('cart.goShop') }}
      </RouterLink>
    </div>

    <div v-else class="mt-8 space-y-4">
      <div class="eco-panel p-6">
        <div v-for="item in cartStore.items" :key="item.productId" class="eco-table-row flex flex-col gap-4 py-4 md:flex-row md:items-center">
          <div class="h-20 w-20 overflow-hidden rounded-2xl bg-brand-mist/70">
            <img v-if="item.image" :src="item.image" :alt="item.productName" class="h-full w-full object-cover" />
          </div>
          <div class="flex-1">
            <div class="text-base font-semibold text-brand-stone">{{ item.productName }}</div>
            <div class="text-sm text-brand-stone/70">¥ {{ Number(item.price).toFixed(2) }}</div>
          </div>
          <div class="flex items-center gap-3">
            <button
              class="eco-focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-mist text-brand-ocean"
              @click="cartStore.updateQuantity(item.productId, item.quantity - 1)"
            >
              -
            </button>
            <span class="w-8 text-center text-sm">{{ item.quantity }}</span>
            <button
              class="eco-focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-mist text-brand-ocean"
              @click="cartStore.updateQuantity(item.productId, item.quantity + 1)"
            >
              +
            </button>
          </div>
          <div class="text-sm text-brand-stone/70">¥ {{ (Number(item.price) * item.quantity).toFixed(2) }}</div>
          <button class="text-xs text-red-500 hover:text-red-600" @click="cartStore.removeItem(item.productId)">{{ $t('cart.remove') }}</button>
        </div>
      </div>

      <div class="eco-panel flex flex-col items-center justify-between gap-4 p-6 md:flex-row">
        <div class="text-sm text-brand-stone/70">
          {{ $t('cart.total') }} <span class="text-xl font-semibold text-brand-deep">¥ {{ cartStore.cartTotal.toFixed(2) }}</span>
        </div>
        <RouterLink
          to="/checkout"
          class="eco-btn-primary eco-focus-ring w-full px-6 py-3 text-sm sm:w-auto"
        >
          {{ $t('cart.checkout') }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>
