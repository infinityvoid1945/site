<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { t } = useI18n()

const navItems = [
  { key: 'user.layout.navDashboard', to: '/account/dashboard' },
  { key: 'user.layout.navOrders', to: '/account/orders' },
  { key: 'user.layout.navProducts', to: '/account/products' },
  { key: 'user.layout.navCart', to: '/cart' },
  { key: 'user.layout.navProfile', to: '/account/profile' },
]

const pageTitle = computed(() => {
  const match = navItems.find((item) => route.path.startsWith(item.to))
  return match ? t(match.key) : t('user.layout.title')
})

const handleLogout = () => {
  userStore.clearToken()
  router.push('/account/login')
}

onMounted(() => {
  userStore.loadProfile()
})
</script>

<template>
  <div class="min-h-screen bg-brand-sand text-brand-stone">
    <div class="flex min-h-screen flex-col md:flex-row">
      <aside class="w-full border-b border-brand-mist/80 bg-white/92 px-5 py-6 shadow-soft md:w-72 md:border-b-0 md:border-r">
        <div class="eco-kicker">{{ t('user.layout.title') }}</div>
        <div class="title-display mt-3 text-xl text-brand-stone">{{ userStore.displayName || t('user.layout.title') }}</div>
        <p class="mt-1 text-xs text-brand-stone/62">{{ t('user.layout.subtitle') }}</p>
        <nav class="mt-6 flex gap-2 overflow-x-auto text-sm md:mt-8 md:flex-col">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="eco-focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-3 py-2 text-brand-stone/78 transition hover:bg-brand-mist/65 hover:text-brand-deep"
            :class="{ 'bg-brand-deep text-white shadow-soft': route.path.startsWith(item.to) }"
          >
            {{ t(item.key) }}
          </RouterLink>
        </nav>
      </aside>
      <div class="flex-1">
        <header class="flex flex-wrap items-center justify-between gap-3 border-b border-brand-mist/80 bg-white/92 px-5 py-4 md:px-8">
          <div>
            <div class="text-xs uppercase tracking-[0.22em] text-brand-ocean/85">Account</div>
            <div class="mt-1 text-base font-semibold text-brand-stone">{{ pageTitle }}</div>
          </div>
          <div class="flex w-full flex-wrap items-center justify-end gap-3 text-sm text-brand-stone/72 sm:w-auto">
            <span>{{ t('user.layout.hello') }}，{{ userStore.displayName }}</span>
            <button
              class="eco-focus-ring rounded-full border border-brand-mist px-4 py-2 text-sm font-semibold text-brand-stone/80 transition hover:border-brand-deep hover:text-brand-deep"
              @click="handleLogout"
            >
              {{ t('user.layout.logout') }}
            </button>
          </div>
        </header>
        <main class="p-5 md:p-8">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>
