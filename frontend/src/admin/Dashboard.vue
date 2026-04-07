<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchAdminDashboard } from '@/api/admin'
import type { DashboardStats } from '@/types/models'
import { useI18n } from 'vue-i18n'

const loading = ref(true)
const stats = ref<DashboardStats>({
  totalOrders: 0,
  pendingOrders: 0,
  totalProducts: 0,
  totalRevenue: 0,
})
const { t } = useI18n()

const quickActions = computed(() => [
  { title: t('admin.dashboard.actionContent'), desc: t('admin.dashboard.actionContentDesc'), to: '/admin/content' },
  { title: t('admin.dashboard.actionProducts'), desc: t('admin.dashboard.actionProductsDesc'), to: '/admin/products' },
  { title: t('admin.dashboard.actionOrders'), desc: t('admin.dashboard.actionOrdersDesc'), to: '/admin/orders' },
  { title: t('admin.dashboard.actionUsers'), desc: t('admin.dashboard.actionUsersDesc'), to: '/admin/users' },
  { title: t('admin.dashboard.actionSettings'), desc: t('admin.dashboard.actionSettingsDesc'), to: '/admin/settings' },
])

const loadStats = async () => {
  loading.value = true
  try {
    stats.value = await fetchAdminDashboard()
  } finally {
    loading.value = false
  }
}

onMounted(loadStats)
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold text-brand-stone">{{ $t('admin.dashboard.title') }}</h2>
    <p class="mt-2 text-sm text-brand-stone/60">{{ $t('admin.dashboard.desc') }}</p>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.dashboard.loading') }}</div>
    <div v-else class="mt-6 grid gap-4 md:grid-cols-4">
      <div class="rounded-2xl border border-brand-mist bg-white p-4 shadow-soft">
        <div class="text-xs text-brand-stone/60">{{ $t('admin.dashboard.totalOrders') }}</div>
        <div class="mt-2 text-2xl font-semibold text-brand-stone">{{ stats.totalOrders }}</div>
      </div>
      <div class="rounded-2xl border border-brand-mist bg-white p-4 shadow-soft">
        <div class="text-xs text-brand-stone/60">{{ $t('admin.dashboard.pendingOrders') }}</div>
        <div class="mt-2 text-2xl font-semibold text-brand-deep">{{ stats.pendingOrders }}</div>
      </div>
      <div class="rounded-2xl border border-brand-mist bg-white p-4 shadow-soft">
        <div class="text-xs text-brand-stone/60">{{ $t('admin.dashboard.totalProducts') }}</div>
        <div class="mt-2 text-2xl font-semibold text-brand-stone">{{ stats.totalProducts }}</div>
      </div>
      <div class="rounded-2xl border border-brand-mist bg-white p-4 shadow-soft">
        <div class="text-xs text-brand-stone/60">{{ $t('admin.dashboard.totalRevenue') }}</div>
        <div class="mt-2 text-2xl font-semibold text-brand-ocean">¥ {{ stats.totalRevenue.toFixed(2) }}</div>
      </div>
    </div>

    <div class="mt-8 grid gap-4 md:grid-cols-2">
      <RouterLink
        v-for="item in quickActions"
        :key="item.to"
        :to="item.to"
        class="rounded-2xl border border-brand-mist bg-white p-5 transition hover:-translate-y-1 hover:shadow-card"
      >
        <div class="text-sm font-semibold text-brand-stone">{{ item.title }}</div>
        <div class="mt-2 text-xs text-brand-stone/60">{{ item.desc }}</div>
      </RouterLink>
    </div>
  </div>
</template>
