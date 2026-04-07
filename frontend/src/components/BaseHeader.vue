<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'
import { useUserStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const settingsStore = useSettingsStore()
const userStore = useUserStore()
const { t } = useI18n()
const siteName = computed(() => settingsStore.siteName || 'SCLS Sustainable Club')
const contactEmail = computed(() => settingsStore.contactEmail || '')
const contactWechat = computed(() => settingsStore.contactWechat || '')
const isLoggedIn = computed(() => userStore.isLoggedIn)
const isMenuOpen = ref(false)

const handleLogout = () => {
  userStore.clearToken()
  router.push('/account/login')
}

const navItems = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.about', to: '/about' },
  { key: 'nav.shop', to: '/shop' },
  { key: 'nav.donate', to: '/donate' },
]

const isNavActive = (to: string) => {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-brand-deep/10 bg-white/90 backdrop-blur-lg">
    <div class="bg-brand-deep text-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[10px] sm:px-6 sm:text-xs">
        <span class="tracking-[0.2em] uppercase text-white/80">{{ t('banner.project') }}</span>
        <span class="hidden font-semibold text-white/95 lg:inline">{{ t('banner.promise') }}</span>
        <div class="order-3 flex basis-full flex-wrap items-center gap-2 text-white/75 sm:order-none sm:basis-auto sm:gap-3">
          <span v-if="contactEmail">{{ t('banner.email') }}：{{ contactEmail }}</span>
          <span v-if="contactWechat">{{ t('banner.wechat') }}：{{ contactWechat }}</span>
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-4">
      <div class="flex items-center justify-between gap-4">
        <RouterLink to="/" class="flex items-center gap-3">
          <img
            src="/logo.jpg"
            :alt="siteName"
            class="h-10 w-auto max-w-[210px] object-contain sm:h-11 sm:max-w-[250px] md:h-14 md:max-w-[320px]"
          />
        </RouterLink>

        <button
          class="eco-focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-deep/15 text-brand-deep md:hidden"
          :aria-label="isMenuOpen ? '关闭菜单' : '打开菜单'"
          @click="toggleMenu"
        >
          <span class="text-xl leading-none">{{ isMenuOpen ? '×' : '≡' }}</span>
        </button>

        <div class="hidden items-center gap-3 md:flex">
          <template v-if="isLoggedIn">
            <RouterLink
              to="/account/dashboard"
              class="eco-focus-ring rounded-full border border-brand-deep/20 px-4 py-2 text-sm font-semibold text-brand-stone/85 transition hover:border-brand-deep hover:text-brand-deep"
            >
              {{ t('nav.account') }}
            </RouterLink>
            <button
              class="eco-focus-ring rounded-full border border-brand-deep/20 px-4 py-2 text-sm font-semibold text-brand-stone/85 transition hover:border-brand-deep hover:text-brand-deep"
              @click="handleLogout"
            >
              {{ t('nav.logout') }}
            </button>
          </template>
          <template v-else>
            <RouterLink
              to="/account/login"
              class="eco-focus-ring rounded-full border border-brand-deep/20 px-4 py-2 text-sm font-semibold text-brand-stone/85 transition hover:border-brand-deep hover:text-brand-deep"
            >
              {{ t('nav.login') }}
            </RouterLink>
            <RouterLink
              to="/account/register"
              class="eco-focus-ring rounded-full border border-brand-deep/20 px-4 py-2 text-sm font-semibold text-brand-stone/85 transition hover:border-brand-deep hover:text-brand-deep"
            >
              {{ t('nav.register') }}
            </RouterLink>
          </template>
          <RouterLink to="/donate" class="eco-btn-primary eco-focus-ring px-5 py-2 text-sm">
            {{ t('home.donate.button') }}
          </RouterLink>
        </div>
      </div>

      <div class="mt-4 hidden border-t border-brand-mist/70 pt-4 md:block">
        <nav class="flex items-center gap-2 text-sm font-semibold text-brand-stone">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="eco-focus-ring rounded-full px-4 py-2 transition"
            :class="
              isNavActive(item.to)
                ? 'bg-brand-deep text-white shadow-soft'
                : 'text-brand-stone/80 hover:bg-brand-mist/60 hover:text-brand-deep'
            "
          >
            <span>{{ t(item.key) }}</span>
          </RouterLink>
        </nav>
      </div>

      <div v-if="isMenuOpen" class="mt-4 space-y-3 rounded-2xl border border-brand-mist bg-white p-4 shadow-soft md:hidden">
        <nav class="grid gap-2 text-sm font-semibold text-brand-stone">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="flex min-h-[44px] items-center rounded-xl px-3 py-2"
            :class="
              isNavActive(item.to)
                ? 'bg-brand-deep text-white'
                : 'text-brand-stone/80 hover:bg-brand-mist/60 hover:text-brand-deep'
            "
          >
            {{ t(item.key) }}
          </RouterLink>
        </nav>
        <div class="grid gap-2">
          <template v-if="isLoggedIn">
            <RouterLink
              to="/account/dashboard"
              class="flex min-h-[44px] w-full items-center rounded-xl border border-brand-mist px-4 py-2 text-sm font-semibold text-brand-stone/80"
            >
              {{ t('nav.account') }}
            </RouterLink>
            <button
              class="min-h-[44px] w-full rounded-xl border border-brand-mist px-4 py-2 text-left text-sm font-semibold text-brand-stone/80"
              @click="handleLogout"
            >
              {{ t('nav.logout') }}
            </button>
          </template>
          <template v-else>
            <RouterLink
              to="/account/login"
              class="flex min-h-[44px] w-full items-center rounded-xl border border-brand-mist px-4 py-2 text-sm font-semibold text-brand-stone/80"
            >
              {{ t('nav.login') }}
            </RouterLink>
            <RouterLink
              to="/account/register"
              class="flex min-h-[44px] w-full items-center rounded-xl border border-brand-mist px-4 py-2 text-sm font-semibold text-brand-stone/80"
            >
              {{ t('nav.register') }}
            </RouterLink>
          </template>
          <RouterLink
            to="/donate"
            class="eco-btn-primary w-full justify-center px-5 py-2 text-sm"
          >
            {{ t('home.donate.button') }}
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>
