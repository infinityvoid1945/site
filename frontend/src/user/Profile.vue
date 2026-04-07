<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { updateUserProfile } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'

const userStore = useUserStore()
const { t } = useI18n()
const displayName = ref('')
const phone = ref('')
const saving = ref(false)
const message = ref('')

const loadProfile = async () => {
  await userStore.loadProfile()
  displayName.value = userStore.profile?.displayName || ''
  phone.value = userStore.profile?.phone || ''
}

const handleSave = async () => {
  if (!displayName.value.trim()) {
    message.value = t('user.profile.nameRequired')
    return
  }
  saving.value = true
  message.value = ''
  try {
    userStore.profile = await updateUserProfile({
      displayName: displayName.value.trim(),
      phone: phone.value.trim() || undefined,
    })
    message.value = t('user.profile.updated')
  } finally {
    saving.value = false
  }
}

onMounted(loadProfile)
</script>

<template>
  <div>
    <div>
      <h2 class="title-display text-3xl text-brand-stone">{{ $t('user.profile.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/62">{{ $t('user.profile.desc') }}</p>
    </div>

    <div class="eco-panel mt-6 max-w-xl p-5">
      <label class="flex flex-col gap-2 text-sm text-brand-stone/74">
        <span>{{ $t('user.profile.account') }}</span>
        <input :value="userStore.profile?.username || ''" disabled class="eco-input bg-brand-mist/45" />
      </label>
      <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/74">
        <span>{{ $t('user.profile.email') }}</span>
        <input :value="userStore.profile?.email || ''" disabled class="eco-input bg-brand-mist/45" />
      </label>
      <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/74">
        <span>{{ $t('user.profile.name') }}</span>
        <input v-model="displayName" class="eco-input" />
      </label>
      <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/74">
        <span>{{ $t('user.profile.phone') }}</span>
        <input v-model="phone" class="eco-input" />
      </label>
      <div v-if="message" class="mt-3 text-sm text-brand-ocean">{{ message }}</div>
      <button
        class="eco-btn-primary eco-focus-ring mt-5 px-5 py-2 text-sm disabled:opacity-60"
        :disabled="saving"
        @click="handleSave"
      >
        {{ saving ? $t('user.profile.saving') : $t('user.profile.save') }}
      </button>
    </div>
  </div>
</template>
