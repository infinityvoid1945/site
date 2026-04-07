<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchProductsAdmin, reviewProductAdmin } from '@/api/admin'
import type { Product } from '@/types/models'
import { useI18n } from 'vue-i18n'

const products = ref<Product[]>([])
const loading = ref(true)
const saving = ref(false)
const statusFilter = ref('pending')
const rejectReason = ref<Record<number, string>>({})
const { t } = useI18n()

const statusOptions = computed(() => [
  { label: t('admin.products.filterPending'), value: 'pending' },
  { label: t('admin.products.filterApproved'), value: 'approved' },
  { label: t('admin.products.filterRejected'), value: 'rejected' },
])

const loadProducts = async () => {
  loading.value = true
  try {
    products.value = await fetchProductsAdmin(statusFilter.value)
  } finally {
    loading.value = false
  }
}

const handleReview = async (product: Product, status: 'approved' | 'rejected') => {
  saving.value = true
  try {
    const reason = rejectReason.value[product.id] || ''
    const updated = await reviewProductAdmin(product.id, {
      status,
      rejectReason: status === 'rejected' ? reason : undefined,
    })
    products.value = products.value.map((item) => (item.id === updated.id ? updated : item))
  } finally {
    saving.value = false
  }
}

onMounted(loadProducts)
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
      <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.products.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.products.desc') }}</p>
      </div>
    <select
      v-model="statusFilter"
      class="rounded-xl border border-brand-mist px-3 py-2 text-sm"
      @change="loadProducts"
    >
        <option v-for="item in statusOptions" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.products.loading') }}</div>
    <div v-else-if="products.length === 0" class="mt-6 rounded-2xl border border-brand-mist bg-white p-5 text-sm text-brand-stone/60">
      {{ $t('admin.products.empty') }}
    </div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="item in products" :key="item.id" class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="text-sm font-semibold text-brand-stone">{{ item.name }}</div>
          <span class="rounded-full bg-brand-mist px-3 py-1 text-xs text-brand-deep">
            {{
              item.status === 'pending'
                ? $t('status.product.pending')
                : item.status === 'approved'
                  ? $t('status.product.approved')
                  : $t('status.product.rejected')
            }}
          </span>
        </div>
        <div class="mt-3 grid gap-2 text-xs text-brand-stone/60 md:grid-cols-2">
          <div>{{ $t('admin.products.submitter') }}：{{ item.owner?.displayName || item.owner?.username || '-' }}</div>
          <div>{{ $t('admin.products.email') }}：{{ item.owner?.email || '-' }}</div>
          <div>{{ $t('admin.products.category') }}：{{ item.category?.name || '-' }}</div>
          <div>{{ $t('admin.products.price') }}：¥ {{ item.price.toFixed(2) }}</div>
          <div>{{ $t('admin.products.stock') }}：{{ item.stock }}</div>
          <div>
            {{ $t('admin.products.active') }}：
            {{ item.isActive ? $t('admin.users.active') : $t('admin.users.disabled') }}
          </div>
        </div>
        <p class="mt-3 text-sm text-brand-stone/70">{{ item.description }}</p>
        <div class="mt-3">
          <img v-if="item.coverUrl" :src="item.coverUrl" :alt="$t('common.productImage')" class="h-32 rounded-xl object-cover" />
        </div>

        <div v-if="item.status === 'rejected' && item.rejectReason" class="mt-3 text-xs text-red-500">
          {{ $t('admin.products.rejectReason') }}：{{ item.rejectReason }}
        </div>

        <div v-if="item.status === 'pending'" class="mt-4 space-y-3">
          <input
            v-model="rejectReason[item.id]"
            :placeholder="$t('admin.products.placeholderReason')"
            class="w-full rounded-xl border border-brand-mist px-3 py-2 text-sm"
          />
          <div class="flex gap-3">
            <button
              class="rounded-full bg-brand-ocean px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
              :disabled="saving"
              @click="handleReview(item, 'approved')"
            >
              {{ $t('admin.products.approve') }}
            </button>
            <button
              class="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-500 transition hover:border-red-300 disabled:opacity-60"
              :disabled="saving"
              @click="handleReview(item, 'rejected')"
            >
              {{ $t('admin.products.reject') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
