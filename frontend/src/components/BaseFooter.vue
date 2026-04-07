<script setup lang="ts">
import { computed } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useI18n } from 'vue-i18n'

const settingsStore = useSettingsStore()
const { t } = useI18n()
const currentYear = new Date().getFullYear()
const siteName = computed(() => settingsStore.siteName || 'SCLS Sustainable Development Club')
const contactWechat = computed(() => settingsStore.contactWechat || t('common.tbd'))
const contactEmail = computed(() => settingsStore.contactEmail || 'contact@scls.club')
</script>

<template>
  <footer class="mt-8 border-t border-brand-mist/70 bg-[#f0f6f2]">
    <div class="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:gap-6 sm:px-6 sm:py-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
      <div class="eco-grid-card p-5 sm:p-6 lg:p-7">
        <div class="eco-kicker">SCLS</div>
        <div class="mt-3 font-heading text-2xl text-brand-stone">{{ siteName }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/76">
          {{ t('footer.about') }}
        </p>
        <div class="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-ocean/80">
          SCLS Sustainable Development Club
        </div>
      </div>

      <div class="eco-grid-card p-5 sm:p-6">
        <div class="text-sm font-semibold text-brand-deep">{{ t('home.path.kicker') }}</div>
        <ul class="mt-4 space-y-3 text-sm text-brand-stone/74">
          <li>{{ t('home.mission.education') }}</li>
          <li>{{ t('home.mission.craft') }}</li>
          <li>{{ t('home.mission.donation') }}</li>
        </ul>
      </div>

      <div class="eco-grid-card p-5 sm:p-6">
        <div class="text-sm font-semibold text-brand-deep">{{ t('home.transparency.kicker') }}</div>
        <ul class="mt-4 space-y-3 text-sm text-brand-stone/74">
          <li>{{ t('banner.promise') }}</li>
          <li>{{ t('home.transparency.usageDesc') }}</li>
          <li>{{ t('home.transparency.disclosureDesc') }}</li>
        </ul>
      </div>

      <div class="eco-grid-card p-5 sm:p-6">
        <div class="text-sm font-semibold text-brand-deep">{{ t('admin.settings.contact') }}</div>
        <ul class="mt-4 space-y-3 text-sm text-brand-stone/74">
          <li>{{ t('banner.email') }}：{{ contactEmail }}</li>
          <li>{{ t('banner.wechat') }}：{{ contactWechat }}</li>
          <li>{{ t('about.sclsInvite') }}</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-brand-mist/80 py-5 text-center text-xs text-brand-stone/60">
      {{ $t('footer.rights', { year: currentYear, siteName }) }}
    </div>
  </footer>
</template>
