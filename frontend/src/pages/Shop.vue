<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchProducts } from '@/api/public'
import type { Product } from '@/types/models'

const loading = ref(true)
const products = ref<Product[]>([])

const loadProducts = async () => {
  loading.value = true
  try {
    products.value = await fetchProducts()
  } finally {
    loading.value = false
  }
}

onMounted(loadProducts)
</script>

<template>
  <div class="eco-page">
    <section class="eco-hero px-6 py-8 sm:px-9 sm:py-10">
      <div class="flex flex-wrap items-center justify-between gap-6">
        <div>
          <div class="eco-kicker">{{ $t('shop.kicker') }}</div>
          <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('shop.title') }}</h1>
          <p class="mt-4 max-w-3xl text-sm leading-8 text-brand-stone/76 sm:text-base">
            {{ $t('shop.desc') }}
          </p>
        </div>
        <RouterLink
          to="/donate"
          class="eco-btn-secondary eco-focus-ring w-full px-5 py-2 text-sm sm:w-auto"
        >
          {{ $t('shop.donate') }}
        </RouterLink>
      </div>
      <div class="mt-6 flex flex-wrap gap-3 text-xs text-brand-stone/70">
        <span class="eco-pill px-4 py-2">{{ $t('shop.tag1') }}</span>
        <span class="eco-pill px-4 py-2">{{ $t('shop.tag2') }}</span>
        <span class="eco-pill px-4 py-2">{{ $t('shop.tag3') }}</span>
      </div>
    </section>

    <div v-if="loading" class="mt-8 text-sm text-brand-stone/60">{{ $t('shop.loading') }}</div>
    <div v-else-if="products.length === 0" class="eco-empty mt-8 p-6 text-sm">
      {{ $t('shop.empty') }}
    </div>
    <div v-else class="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="product in products"
        :key="product.id"
        class="eco-grid-card p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-brand-mist/65">
          <img
            v-if="product.coverUrl"
            :src="product.coverUrl"
            :alt="product.name"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-4 flex items-center justify-between text-sm">
          <span class="rounded-full bg-brand-mist/70 px-3 py-1 text-xs font-semibold text-brand-ocean">
            {{ product.category?.name ?? $t('shop.defaultCategory') }}
          </span>
          <span class="font-semibold text-brand-deep">¥ {{ product.price.toFixed(2) }}</span>
        </div>
        <div class="mt-3 text-base font-semibold text-brand-stone">{{ product.name }}</div>
        <p class="mt-2 text-sm leading-7 text-brand-stone/72">{{ product.description }}</p>
        <div class="mt-4 flex items-center justify-between text-xs text-brand-stone/60">
          <span>{{ $t('shop.stock') }}：{{ product.stock }}</span>
          <RouterLink
            :to="`/shop/${product.id}`"
            class="text-sm font-semibold text-brand-ocean transition hover:text-brand-deep"
          >
            {{ $t('shop.view') }}
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
