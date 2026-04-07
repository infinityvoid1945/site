<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { requestLanguageChange } from '@/utils/translate'

const languageOptions = [
  { value: 'chinese_simplified', label: '简体中文' },
  { value: 'english', label: 'English' },
  { value: 'chinese_traditional', label: '繁體中文' },
  { value: 'japanese', label: '日本語' },
  { value: 'korean', label: '한국어' },
  { value: 'french', label: 'Français' },
  { value: 'german', label: 'Deutsch' },
  { value: 'spanish', label: 'Español' },
  { value: 'portuguese', label: 'Português' },
  { value: 'russian', label: 'Русский' },
  { value: 'italian', label: 'Italiano' },
  { value: 'dutch', label: 'Nederlands' },
  { value: 'vietnamese', label: 'Tiếng Việt' },
  { value: 'thai', label: 'ไทย' },
  { value: 'indonesian', label: 'Bahasa Indonesia' },
  { value: 'arabic', label: 'العربية' },
  { value: 'turkish', label: 'Türkçe' },
  { value: 'hindi', label: 'हिन्दी' },
  { value: 'bengali', label: 'বাংলা' },
  { value: 'swedish', label: 'Svenska' },
  { value: 'norwegian', label: 'Norsk' },
  { value: 'finnish', label: 'Suomi' },
  { value: 'polish', label: 'Polski' },
  { value: 'czech', label: 'Čeština' },
  { value: 'greek', label: 'Ελληνικά' },
  { value: 'hebrew', label: 'עברית' },
]

const selectedLanguage = ref('chinese_simplified')
const selectRef = ref<HTMLSelectElement | null>(null)
let lastValue = ''

const doChange = (value: string) => {
  if (!value || value === lastValue) return
  lastValue = value
  selectedLanguage.value = value
  requestLanguageChange(value)
}

const handleChange = (e: Event) => {
  const el = e.target as HTMLSelectElement
  doChange(el.value)
}

const handleInput = (e: Event) => {
  const el = e.target as HTMLSelectElement
  doChange(el.value)
}

onMounted(() => {
  const match = document.cookie.match(/(?:^|;\s*)translate_lang=([^;]+)/)
  let saved = match?.[1] ? decodeURIComponent(match[1]) : null
  if (!saved) {
    try { saved = localStorage.getItem('translate_lang') } catch {}
  }
  if (saved) {
    selectedLanguage.value = saved
    lastValue = saved
  } else {
    lastValue = selectedLanguage.value
  }

  nextTick(() => {
    const el = selectRef.value
    if (!el) return
    el.addEventListener('change', handleChange, { passive: true })
    el.addEventListener('input', handleInput, { passive: true })
  })
})
</script>

<template>
  <div id="translate-floating" class="translate-float notranslate">
    <select ref="selectRef" :value="selectedLanguage" class="translateSelectLanguage">
      <option v-for="option in languageOptions" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
  <RouterView />
</template>
