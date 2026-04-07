<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchCaptcha, registerUser } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const userStore = useUserStore()
const { t } = useI18n()

const form = reactive({
  username: '',
  email: '',
  phoneCountry: '+86',
  phone: '',
  password: '',
  confirmPassword: '',
  captchaId: '',
  captchaAnswer: '',
})
const error = ref('')
const loading = ref(false)
const captchaImage = ref('')
const nameRegex = /^[A-Za-z0-9\u4e00-\u9fa5]+$/
const emailDomains = [
  'qq.com',
  'foxmail.com',
  '163.com',
  '126.com',
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'edu.cn',
  'edu.com',
  'yahoo.com',
  'icloud.com',
]

const emailOptions = computed(() => {
  const value = form.email.trim()
  if (!value) return []
  const [name, domainInput] = value.split('@')
  if (!name) return []
  const domainLower = (domainInput || '').toLowerCase()
  return emailDomains
    .filter((domain) => !domainLower || domain.startsWith(domainLower))
    .map((domain) => `${name}@${domain}`)
})

const loadCaptcha = async () => {
  const data = await fetchCaptcha()
  form.captchaId = data.id
  captchaImage.value = data.image
  form.captchaAnswer = ''
}

const handleRegister = async () => {
  error.value = ''
  if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
    error.value = t('user.register.errorRequired')
    return
  }
  if (!nameRegex.test(form.username.trim())) {
    error.value = t('user.register.errorName')
    return
  }
  if (form.password.length < 6) {
    error.value = t('user.register.errorPassword')
    return
  }
  if (!form.captchaAnswer.trim() || !form.captchaId) {
    error.value = t('user.register.errorCaptcha')
    return
  }
  if (form.password !== form.confirmPassword) {
    error.value = t('user.register.errorConfirm')
    return
  }
  const phoneDigits = form.phone.trim().replace(/\D/g, '')
  const countryCodeRaw = form.phoneCountry.trim()
  const countryCode = countryCodeRaw ? (countryCodeRaw.startsWith('+') ? countryCodeRaw : `+${countryCodeRaw}`) : ''
  if (phoneDigits && !countryCode) {
    error.value = t('user.register.errorPhoneCode')
    return
  }
  const phoneValue = phoneDigits ? `${countryCode}${phoneDigits}` : undefined
  loading.value = true
  try {
    const { token } = await registerUser({
      username: form.username.trim(),
      password: form.password,
      email: form.email.trim(),
      displayName: form.username.trim(),
      phone: phoneValue,
      captchaId: form.captchaId,
      captchaAnswer: form.captchaAnswer,
    })
    userStore.setToken(token)
    await userStore.loadProfile()
    router.push('/account/dashboard')
  } catch (err) {
    error.value = t('user.register.errorRegister')
  } finally {
    loading.value = false
  }
}

loadCaptcha()
</script>

<template>
  <div class="eco-page flex max-w-3xl items-center justify-center">
    <div class="eco-hero w-full max-w-xl p-8">
      <div class="flex items-center justify-between">
        <h1 class="title-display text-3xl text-brand-stone">{{ t('user.register.title') }}</h1>
      </div>
      <p class="mt-2 text-sm text-brand-stone/62">{{ t('user.register.desc') }}</p>

      <div class="mt-6 space-y-4 text-sm text-brand-stone/74">
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.account') }}</span>
          <input v-model="form.username" class="eco-input" />
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.email') }}</span>
          <input
            v-model="form.email"
            class="eco-input"
            list="email-suggestions"
            autocomplete="email"
          />
          <datalist id="email-suggestions">
            <option v-for="option in emailOptions" :key="option" :value="option"></option>
          </datalist>
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.phone') }}</span>
          <div class="flex items-center gap-2">
            <input
              v-model="form.phoneCountry"
              class="eco-input w-24 text-sm"
              placeholder="+86"
            />
            <input
              v-model="form.phone"
              class="eco-input flex-1"
              placeholder="手机号"
            />
          </div>
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.password') }}</span>
          <input v-model="form.password" type="password" class="eco-input" />
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.confirm') }}</span>
          <input v-model="form.confirmPassword" type="password" class="eco-input" />
        </label>
        <label class="flex flex-col gap-2">
          <span>{{ t('user.register.captcha') }}</span>
          <div class="flex items-center gap-2">
            <div class="flex h-12 w-36 items-center justify-center rounded-xl border border-brand-mist/80 bg-white/90">
              <img v-if="captchaImage" :src="captchaImage" :alt="t('user.register.captchaAlt')" class="h-10 w-32 object-contain" />
            </div>
            <input v-model="form.captchaAnswer" class="eco-input flex-1" />
          </div>
        </label>
      </div>

      <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>

      <button
        class="eco-btn-primary eco-focus-ring mt-6 w-full px-6 py-3 text-sm disabled:opacity-60"
        :disabled="loading"
        @click="handleRegister"
      >
        {{ loading ? t('user.register.submitting') : t('user.register.submit') }}
      </button>

      <div class="mt-4 text-center text-sm text-brand-stone/60">
        {{ t('user.register.hasAccount') }}
        <RouterLink to="/account/login" class="text-brand-ocean">{{ t('user.register.toLogin') }}</RouterLink>
      </div>
    </div>
  </div>
</template>
