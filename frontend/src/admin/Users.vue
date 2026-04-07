<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchAdminUsers, updateAdminUserStatus } from '@/api/admin'
import type { AdminUser } from '@/types/models'

const users = ref<AdminUser[]>([])
const loading = ref(true)
const saving = ref(false)
const keyword = ref('')

const loadUsers = async () => {
  loading.value = true
  try {
    users.value = await fetchAdminUsers(keyword.value.trim() || undefined)
  } finally {
    loading.value = false
  }
}

const handleToggle = async (user: AdminUser) => {
  saving.value = true
  try {
    const updated = await updateAdminUserStatus(user.id, !user.isActive)
    users.value = users.value.map((item) => (item.id === updated.id ? { ...item, ...updated } : item))
  } finally {
    saving.value = false
  }
}

onMounted(loadUsers)
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
      <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.users.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.users.desc') }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <input
          v-model="keyword"
          :placeholder="$t('admin.users.search')"
          class="rounded-xl border border-brand-mist px-3 py-2 text-sm"
          @keyup.enter="loadUsers"
        />
        <button
          class="rounded-full bg-brand-ocean px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:bg-brand-deep"
          :disabled="loading"
          @click="loadUsers"
        >
          {{ $t('common.search') }}
        </button>
      </div>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('common.loading') }}</div>
    <div v-else-if="users.length === 0" class="mt-6 rounded-2xl border border-brand-mist bg-white p-5 text-sm text-brand-stone/60">
      {{ $t('admin.users.empty') }}
    </div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="user in users" :key="user.id" class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-brand-stone">
              {{ user.displayName || user.username }}
              <span class="ml-2 text-xs text-brand-stone/50">@{{ user.username }}</span>
            </div>
            <div class="mt-1 text-xs text-brand-stone/60">{{ user.email }}</div>
          </div>
          <button
            class="rounded-full border border-brand-mist px-3 py-1 text-xs font-semibold transition hover:border-brand-ocean hover:text-brand-ocean disabled:opacity-60"
            :disabled="saving"
            @click="handleToggle(user)"
          >
            {{ user.isActive ? $t('admin.users.disable') : $t('admin.users.enable') }}
          </button>
        </div>
        <div class="mt-3 grid gap-2 text-xs text-brand-stone/60 md:grid-cols-4">
          <div>{{ $t('admin.users.phone') }}：{{ user.phone || '-' }}</div>
          <div>{{ $t('admin.users.orders') }}：{{ user.orderCount }}</div>
          <div>{{ $t('admin.users.products') }}：{{ user.productCount }}</div>
          <div>
            {{ $t('common.status') }}：
            <span :class="user.isActive ? 'text-emerald-600' : 'text-red-500'">
              {{ user.isActive ? $t('admin.users.active') : $t('admin.users.disabled') }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
