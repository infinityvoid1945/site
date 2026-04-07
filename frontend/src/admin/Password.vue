<script setup lang="ts">
import { ref } from 'vue'
import { updateAdminPassword } from '@/api/admin'
import { useI18n } from 'vue-i18n'

const password = ref('')
const confirmPassword = ref('')
const saving = ref(false)
const message = ref('')
const error = ref('')
const { t } = useI18n()

const handleSave = async () => {
  message.value = ''
  error.value = ''
  if (!password.value || password.value.length < 6) {
    error.value = t('admin.password.errorLen')
    return
  }
  if (password.value !== confirmPassword.value) {
    error.value = t('admin.password.errorMatch')
    return
  }
  saving.value = true
  try {
    await updateAdminPassword({ password: password.value })
    message.value = t('admin.password.saved')
    password.value = ''
    confirmPassword.value = ''
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div>
      <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.password.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.password.desc') }}</p>
    </div>

    <div class="mt-6 max-w-xl rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
      <label class="flex flex-col gap-2 text-sm text-brand-stone/70">
        <span>{{ $t('admin.password.new') }}</span>
        <input v-model="password" type="password" class="rounded-xl border border-brand-mist px-3 py-2" />
      </label>
      <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
        <span>{{ $t('admin.password.confirm') }}</span>
        <input v-model="confirmPassword" type="password" class="rounded-xl border border-brand-mist px-3 py-2" />
      </label>

      <div v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</div>
      <div v-if="message" class="mt-3 text-sm text-brand-ocean">{{ message }}</div>

      <button
        class="mt-5 rounded-full bg-brand-ocean px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
        :disabled="saving"
        @click="handleSave"
      >
        {{ saving ? $t('admin.password.saving') : $t('admin.password.save') }}
      </button>
    </div>
  </div>
</template>
