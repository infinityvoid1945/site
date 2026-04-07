<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchDonationQr } from '@/api/public'
import type { DonationQr } from '@/types/models'

const loading = ref(true)
const qrInfo = ref<DonationQr | null>(null)

const loadQr = async () => {
  loading.value = true
  try {
    qrInfo.value = await fetchDonationQr()
  } catch (error) {
    qrInfo.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadQr)
</script>

<template>
  <div class="eco-page">
    <section class="eco-hero px-6 py-8 sm:px-9 sm:py-10">
      <div class="eco-kicker">{{ $t('donate.kicker') }}</div>
      <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('donate.title') }}</h1>
      <p class="mt-4 max-w-3xl text-sm leading-8 text-brand-stone/76 sm:text-base">
        {{ $t('donate.desc') }}
      </p>
      <div class="mt-6 flex flex-wrap gap-3 text-xs text-brand-stone/70">
        <span class="eco-pill px-4 py-2">{{ $t('donate.tag1') }}</span>
        <span class="eco-pill px-4 py-2">{{ $t('donate.tag2') }}</span>
        <span class="eco-pill px-4 py-2">{{ $t('donate.tag3') }}</span>
      </div>
    </section>

    <div class="mt-8 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
      <div class="eco-panel p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('donate.qrTitle') }}</div>
        <div class="mt-4 flex h-72 items-center justify-center rounded-2xl border border-dashed border-brand-mist/85 bg-brand-mist/36">
          <img
            v-if="qrInfo?.imageUrl && !loading"
            :src="qrInfo.imageUrl"
            :alt="qrInfo.title"
            class="h-60 w-60 rounded-2xl object-cover"
          />
          <div v-else class="text-sm text-brand-stone/60">{{ $t('donate.qrEmpty') }}</div>
        </div>
        <p class="mt-4 text-sm leading-7 text-brand-stone/74">{{ qrInfo?.note ?? $t('donate.thanks') }}</p>
      </div>
      <div class="eco-panel p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('donate.guideTitle') }}</div>
        <ul class="mt-4 space-y-3 text-sm leading-7 text-brand-stone/74">
          <li>{{ $t('donate.guide1') }}</li>
          <li>{{ $t('donate.guide2') }}</li>
          <li>{{ $t('donate.guide3') }}</li>
        </ul>
        <div class="mt-6 rounded-2xl border border-brand-mist/80 bg-brand-mist/50 p-4 text-sm leading-7 text-brand-stone/76">
          {{ $t('donate.thanks') }}
        </div>
      </div>
    </div>
  </div>
</template>
