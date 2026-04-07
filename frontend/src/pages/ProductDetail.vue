<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchProductDetail } from '@/api/public'
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/types/models'

const route = useRoute()
const loading = ref(true)
const product = ref<Product | null>(null)
const cartStore = useCartStore()

const loadProduct = async () => {
  loading.value = true
  try {
    product.value = await fetchProductDetail(route.params.id as string)
  } finally {
    loading.value = false
  }
}

onMounted(loadProduct)
watch(
  () => route.params.id,
  () => {
    loadProduct()
  }
)

const handleAddToCart = () => {
  if (!product.value) return
  cartStore.addToCart({
    productId: product.value.id,
    productName: product.value.name,
    price: product.value.price,
    image: product.value.coverUrl,
  })
}
</script>

<template>
  <div class="eco-page">
    <div v-if="loading" class="text-sm text-brand-stone/60">{{ $t('shop.loading') }}</div>
    <div v-else-if="product" class="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
      <div class="eco-panel p-6">
        <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-brand-mist/65">
          <img
            v-if="product.coverUrl"
            :src="product.coverUrl"
            :alt="product.name"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-4 text-xs font-semibold text-brand-ocean">
          {{ product.category?.name ?? $t('shop.defaultCategory') }}
        </div>
        <div class="title-display mt-2 text-3xl text-brand-stone">{{ product.name }}</div>
        <p class="mt-3 text-sm leading-8 text-brand-stone/74">{{ product.description }}</p>
        <div class="mt-5 section-divider"></div>
        <div class="mt-4 text-xs text-brand-stone/60">
          {{ $t('product.designNote') }}
        </div>
      </div>
      <div class="eco-panel p-6">
        <div class="eco-kicker">{{ $t('product.section') }}</div>
        <div class="title-display mt-4 text-4xl text-brand-deep">¥ {{ product.price.toFixed(2) }}</div>
        <div class="mt-2 text-sm text-brand-stone/74">{{ $t('product.stock') }}：{{ product.stock }}</div>
        <div class="mt-6 rounded-2xl border border-brand-mist/75 bg-brand-mist/48 p-4 text-sm leading-7 text-brand-stone/76">
          {{ $t('product.donateNote') }}
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <button
            class="eco-btn-secondary eco-focus-ring w-full px-6 py-3 text-sm sm:w-auto"
            @click="handleAddToCart"
          >
            {{ $t('product.addCart') }}
          </button>
          <RouterLink
            to="/checkout"
            class="eco-btn-primary eco-focus-ring w-full px-6 py-3 text-sm sm:w-auto"
            @click="handleAddToCart"
          >
            {{ $t('product.buyNow') }}
          </RouterLink>
        </div>
        <div class="mt-6 text-xs text-brand-stone/60">
          {{ $t('product.payNote') }}
        </div>
      </div>
    </div>
    <div v-else class="text-sm text-brand-stone/60">{{ $t('product.notFound') }}</div>
  </div>
</template>
