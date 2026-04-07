<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  fetchDonationQrAdmin,
  fetchPaymentQrAdmin,
  updateDonationQrAdmin,
  updatePaymentQrAdmin,
} from '@/api/admin'
import type { DonationQr } from '@/types/models'
import { useI18n } from 'vue-i18n'

const donationQr = ref<DonationQr | null>(null)
const paymentQr = ref<DonationQr | null>(null)
const loading = ref(true)
const saving = ref(false)
const message = ref('')
const { t } = useI18n()

const loadQr = async () => {
  loading.value = true
  try {
    const [donation, payment] = await Promise.all([fetchDonationQrAdmin(), fetchPaymentQrAdmin()])
    donationQr.value = donation
    paymentQr.value = payment
  } finally {
    loading.value = false
  }
}

const uploadQr = async (type: 'donation' | 'payment', file: File | null) => {
  if (!file) return
  saving.value = true
  message.value = ''
  try {
    const payload = new FormData()
    payload.append('image', file)
    if (type === 'donation') {
      donationQr.value = await updateDonationQrAdmin(payload)
      message.value = t('admin.media.updatedDonation')
    } else {
      paymentQr.value = await updatePaymentQrAdmin(payload)
      message.value = t('admin.media.updatedPayment')
    }
  } finally {
    saving.value = false
  }
}

onMounted(loadQr)
</script>

<template>
  <div>
    <div>
      <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.media.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.media.desc') }}</p>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.media.loading') }}</div>
    <div v-else class="mt-6 grid gap-6 md:grid-cols-2">
      <div class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.media.donation') }}</div>
        <div class="mt-4 flex h-56 items-center justify-center rounded-2xl border border-dashed border-brand-mist">
          <img
            v-if="donationQr?.imageUrl"
            :src="donationQr.imageUrl"
            :alt="t('admin.media.donation')"
            class="h-44 w-44 rounded-2xl object-cover"
          />
        </div>
        <input type="file" class="mt-4 text-sm" @change="(event) => uploadQr('donation', (event.target as HTMLInputElement).files?.[0] ?? null)" />
      </div>

      <div class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.media.payment') }}</div>
        <div class="mt-4 flex h-56 items-center justify-center rounded-2xl border border-dashed border-brand-mist">
          <img
            v-if="paymentQr?.imageUrl"
            :src="paymentQr.imageUrl"
            :alt="t('admin.media.payment')"
            class="h-44 w-44 rounded-2xl object-cover"
          />
        </div>
        <input type="file" class="mt-4 text-sm" @change="(event) => uploadQr('payment', (event.target as HTMLInputElement).files?.[0] ?? null)" />
      </div>
    </div>

    <div v-if="message" class="mt-4 text-sm text-brand-ocean">{{ message }}</div>
  </div>
</template>
