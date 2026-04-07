<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loginUser } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { t } = useI18n()

const form = reactive({
  account: '',
  password: '',
})
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  error.value = ''
  if (!form.account.trim() || !form.password.trim()) {
    error.value = t('user.login.empty')
    return
  }
  loading.value = true
  try {
    const { token } = await loginUser({ account: form.account.trim(), password: form.password })
    userStore.setToken(token)
    await userStore.loadProfile()
    const redirect = (route.query.redirect as string) || '/account/dashboard'
    router.push(redirect)
  } catch (err) {
    error.value = t('user.login.error')
  } finally {
    loading.value = false
  }
}

</script>

<template>
  <div class="eco-page flex max-w-2xl items-center justify-center">
    <div class="eco-hero w-full max-w-md p-8">
      <div class="flex items-center justify-between">
        <h1 class="title-display text-3xl text-brand-stone">{{ t('user.login.title') }}</h1>
      </div>
      <p class="mt-2 text-sm text-brand-stone/62">{{ t('user.login.desc') }}</p>

      <div class="mt-6 space-y-4 text-sm text-brand-stone/74">
        <label class="flex flex-col gap-2">
          <span>{{ t('user.login.account') }}</span>
          <input v-model="form.account" class="eco-input" />
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.login.password') }}</span>
          <input v-model="form.password" type="password" class="eco-input" />
        </label>
      </div>

      <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>

      <button
        class="eco-btn-primary eco-focus-ring mt-6 w-full px-6 py-3 text-sm disabled:opacity-60"
        :disabled="loading"
        @click="handleLogin"
      >
        {{ loading ? t('user.login.submitting') : t('user.login.submit') }}
      </button>

      <div class="mt-4 text-center text-sm text-brand-stone/60">
        {{ t('user.login.noAccount') }}
        <RouterLink to="/account/register" class="text-brand-ocean">{{ t('user.login.toRegister') }}</RouterLink>
      </div>
    </div>
  </div>
</template>
