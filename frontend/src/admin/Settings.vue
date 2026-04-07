<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { fetchAdminSettings, updateAdminSettings } from '@/api/admin'
import { useI18n } from 'vue-i18n'

const form = reactive({
  site_name: '',
  contact_wechat: '',
  contact_email: '',
  payment_info: '',
})

const loading = ref(true)
const saving = ref(false)
const message = ref('')
const { t } = useI18n()

const loadSettings = async () => {
  loading.value = true
  try {
    const data = await fetchAdminSettings()
    form.site_name = data.site_name || 'SCLS Sustainable Development Club'
    form.contact_wechat = data.contact_wechat || ''
    form.contact_email = data.contact_email || ''
    form.payment_info = data.payment_info || ''
  } finally {
    loading.value = false
  }
}

const handleSave = async () => {
  saving.value = true
  message.value = ''
  try {
    await updateAdminSettings({
      site_name: form.site_name,
      contact_wechat: form.contact_wechat,
      contact_email: form.contact_email,
      payment_info: form.payment_info,
    })
    message.value = t('admin.settings.saved')
  } finally {
    saving.value = false
  }
}

onMounted(loadSettings)
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.settings.title') }}</h2>
        <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.settings.desc') }}</p>
      </div>
      <button
        class="rounded-full bg-brand-ocean px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
        :disabled="saving"
        @click="handleSave"
      >
        {{ saving ? $t('admin.settings.saving') : $t('admin.settings.save') }}
      </button>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.settings.loading') }}</div>
    <div v-else class="mt-6 space-y-6">
      <div class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.settings.basic') }}</div>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.settings.siteName') }}</span>
          <input v-model="form.site_name" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
      </div>

      <div class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.settings.contact') }}</div>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.settings.wechat') }}</span>
          <input v-model="form.contact_wechat" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.settings.email') }}</span>
          <input v-model="form.contact_email" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
      </div>

      <div class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.settings.payment') }}</div>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.settings.paymentInfo') }}</span>
          <textarea v-model="form.payment_info" rows="4" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
        <div class="mt-3 text-xs text-brand-stone/60">
          {{ $t('admin.settings.tipPrefix') }}
          <RouterLink to="/admin/media" class="text-brand-ocean">{{ $t('admin.settings.tipLink') }}</RouterLink>
          {{ $t('admin.settings.tipSuffix') }}
        </div>
      </div>
    </div>

    <div v-if="message" class="mt-4 text-sm text-brand-ocean">{{ message }}</div>
  </div>
</template>
