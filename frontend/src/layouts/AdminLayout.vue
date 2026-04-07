<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { clearAdminToken } from '@/utils/auth'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const navItems = [
  { key: 'admin.layout.navDashboard', to: '/admin/dashboard' },
  { key: 'admin.layout.navContent', to: '/admin/content' },
  { key: 'admin.layout.navCategories', to: '/admin/categories' },
  { key: 'admin.layout.navProducts', to: '/admin/products' },
  { key: 'admin.layout.navOrders', to: '/admin/orders' },
  { key: 'admin.layout.navUsers', to: '/admin/users' },
  { key: 'admin.layout.navMedia', to: '/admin/media' },
  { key: 'admin.layout.navSettings', to: '/admin/settings' },
  { key: 'admin.layout.navPassword', to: '/admin/password' },
]

const pageTitle = computed(() => {
  const match = navItems.find((item) => route.path.startsWith(item.to))
  return match ? t(match.key) : t('admin.layout.title')
})

const handleLogout = () => {
  clearAdminToken()
  router.push('/admin/login')
}

</script>

<template>
  <div class="min-h-screen bg-brand-sand">
    <div class="flex min-h-screen flex-col md:flex-row">
      <aside class="w-full border-b border-brand-mist bg-white/90 px-5 py-6 shadow-soft md:w-64 md:border-b-0 md:border-r">
        <div class="text-lg font-heading text-brand-stone">{{ t('admin.layout.title') }}</div>
        <p class="mt-1 text-xs text-brand-stone/60">{{ t('admin.layout.subtitle') }}</p>
        <nav class="mt-6 flex gap-2 overflow-x-auto text-sm md:mt-8 md:flex-col">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="whitespace-nowrap rounded-xl px-3 py-2 text-brand-stone/70 transition hover:bg-brand-mist hover:text-brand-deep"
            :class="{ 'bg-brand-mist text-brand-deep shadow-soft': route.path.startsWith(item.to) }"
          >
            {{ t(item.key) }}
          </RouterLink>
        </nav>
      </aside>
      <div class="flex-1">
        <header class="flex flex-wrap items-center justify-between gap-3 border-b border-brand-mist bg-white/90 px-6 py-4 md:px-8">
          <div class="text-base font-semibold text-brand-stone">{{ pageTitle }}</div>
          <div class="flex items-center gap-3">
            <button
              class="rounded-full border border-brand-mist px-4 py-2 text-sm font-semibold text-brand-stone/70 transition hover:border-brand-ocean hover:text-brand-ocean"
              @click="handleLogout"
            >
              {{ t('admin.layout.logout') }}
            </button>
          </div>
        </header>
        <main class="p-8">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>
