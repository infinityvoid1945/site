<script setup lang="ts">
import { onMounted } from 'vue'
import BaseHeader from '@/components/BaseHeader.vue'
import BaseFooter from '@/components/BaseFooter.vue'
import { useSettingsStore } from '@/stores/settings'

const settingsStore = useSettingsStore()

onMounted(() => {
  settingsStore.loadSettings()
})
</script>

<template>
  <div class="min-h-screen bg-brand-sand text-brand-stone">
    <BaseHeader />
    <main class="bg-hero-radial bg-grid-paper">
      <RouterView />
    </main>
    <BaseFooter />
  </div>
</template>
