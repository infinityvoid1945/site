<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { adminLogin } from '@/api/admin'
import { setAdminToken } from '@/utils/auth'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const route = useRoute()
const loading = ref(false)
const error = ref('')
const { t } = useI18n()

const form = reactive({
  username: '',
  password: '',
})

const handleLogin = async () => {
  if (!form.username.trim() || !form.password.trim()) {
    error.value = t('admin.login.empty')
    return
  }
  error.value = ''
  loading.value = true
  try {
    const result = await adminLogin(form)
    setAdminToken(result.token)
    const redirect = (route.query.redirect as string) || '/admin/dashboard'
    router.push(redirect)
  } catch (err) {
    error.value = t('admin.login.error')
  } finally {
    loading.value = false
  }
}

</script>

<template>
  <div class="min-h-screen bg-brand-sand">
    <div class="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-16">
      <div class="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <div class="flex items-center justify-between">
          <div class="text-sm font-semibold text-brand-ocean">{{ t('admin.login.kicker') }}</div>
        </div>
        <h1 class="mt-3 font-heading text-3xl text-brand-stone">{{ t('admin.login.title') }}</h1>
        <p class="mt-2 text-sm text-brand-stone/70">{{ t('admin.login.desc') }}</p>

        <div class="mt-6 space-y-4 text-sm text-brand-stone/70">
          <label class="flex flex-col gap-2">
            <span>{{ t('admin.login.account') }}</span>
            <input v-model="form.username" class="rounded-xl border border-brand-mist px-3 py-2" />
          </label>
          <label class="flex flex-col gap-2">
            <span>{{ t('admin.login.password') }}</span>
            <input
              v-model="form.password"
              type="password"
              class="rounded-xl border border-brand-mist px-3 py-2"
            />
          </label>
        </div>

        <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>

        <button
          class="mt-6 w-full rounded-full bg-brand-ocean px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
          :disabled="loading"
          @click="handleLogin"
        >
          {{ loading ? t('admin.login.submitting') : t('admin.login.submit') }}
        </button>
      </div>
    </div>
  </div>
</template>
