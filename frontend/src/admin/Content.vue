<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchAdminContent, updateAdminContent } from '@/api/admin'
import type { ContentBlock } from '@/types/models'
import { useI18n } from 'vue-i18n'

const blocks = ref<ContentBlock[]>([])
const loading = ref(true)
const saving = ref(false)
const message = ref('')
const { t } = useI18n()

const loadContent = async () => {
  loading.value = true
  try {
    blocks.value = await fetchAdminContent()
  } finally {
    loading.value = false
  }
}

const handleSave = async () => {
  saving.value = true
  message.value = ''
  try {
    blocks.value = await updateAdminContent(blocks.value)
    message.value = t('admin.content.saved')
  } finally {
    saving.value = false
  }
}

onMounted(loadContent)
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.content.title') }}</h2>
        <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.content.desc') }}</p>
      </div>
      <button
        class="rounded-full bg-brand-ocean px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
        :disabled="saving"
        @click="handleSave"
      >
        {{ saving ? $t('admin.content.saving') : $t('admin.content.save') }}
      </button>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.content.loading') }}</div>
    <div v-else class="mt-6 space-y-6">
      <div v-for="block in blocks" :key="block.id" class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="text-xs font-semibold text-brand-ocean">{{ $t('admin.content.key') }}：{{ block.key }}</div>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.content.fieldTitle') }}</span>
          <input v-model="block.title" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.content.fieldBody') }}</span>
          <textarea v-model="block.body" rows="4" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
        <label class="mt-4 flex flex-col gap-2 text-sm text-brand-stone/70">
          <span>{{ $t('admin.content.fieldImage') }}</span>
          <input v-model="block.imageUrl" class="rounded-xl border border-brand-mist px-3 py-2" />
        </label>
      </div>
    </div>

    <div v-if="message" class="mt-4 text-sm text-brand-ocean">{{ message }}</div>
  </div>
</template>
