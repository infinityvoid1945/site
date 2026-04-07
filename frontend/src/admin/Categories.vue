<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { createCategory, deleteCategory, fetchCategories, updateCategory } from '@/api/admin'
import type { Category } from '@/types/models'

const categories = ref<Category[]>([])
const loading = ref(true)
const saving = ref(false)
const newCategory = reactive({ name: '', description: '' })

const loadCategories = async () => {
  loading.value = true
  try {
    categories.value = await fetchCategories()
  } finally {
    loading.value = false
  }
}

const handleCreate = async () => {
  if (!newCategory.name.trim()) return
  saving.value = true
  try {
    const created = await createCategory(newCategory)
    categories.value = [...categories.value, created]
    newCategory.name = ''
    newCategory.description = ''
  } finally {
    saving.value = false
  }
}

const handleUpdate = async (item: Category) => {
  saving.value = true
  try {
    await updateCategory(item.id, { name: item.name, description: item.description })
  } finally {
    saving.value = false
  }
}

const handleDelete = async (item: Category) => {
  saving.value = true
  try {
    await deleteCategory(item.id)
    categories.value = categories.value.filter((category) => category.id !== item.id)
  } finally {
    saving.value = false
  }
}

onMounted(loadCategories)
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-lg font-semibold text-brand-stone">{{ $t('admin.categories.title') }}</h2>
        <p class="mt-1 text-sm text-brand-stone/60">{{ $t('admin.categories.desc') }}</p>
      </div>
    </div>

    <div class="mt-6 rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
      <div class="text-sm font-semibold text-brand-stone">{{ $t('admin.categories.newTitle') }}</div>
      <div class="mt-4 grid gap-4 md:grid-cols-3">
        <input
          v-model="newCategory.name"
          :placeholder="$t('admin.categories.name')"
          class="rounded-xl border border-brand-mist px-3 py-2 text-sm"
        />
        <input
          v-model="newCategory.description"
          :placeholder="$t('admin.categories.description')"
          class="rounded-xl border border-brand-mist px-3 py-2 text-sm md:col-span-2"
        />
      </div>
      <button
        class="mt-4 rounded-full bg-brand-ocean px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-deep disabled:opacity-60"
        :disabled="saving"
        @click="handleCreate"
      >
        {{ $t('admin.categories.add') }}
      </button>
    </div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('admin.categories.loading') }}</div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="item in categories" :key="item.id" class="rounded-2xl border border-brand-mist bg-white p-5 shadow-soft">
        <div class="grid gap-4 md:grid-cols-3">
          <input v-model="item.name" class="rounded-xl border border-brand-mist px-3 py-2 text-sm" />
          <input
            v-model="item.description"
            class="rounded-xl border border-brand-mist px-3 py-2 text-sm md:col-span-2"
          />
        </div>
        <div class="mt-4 flex gap-3">
          <button
            class="rounded-full border border-brand-mist px-4 py-2 text-xs font-semibold text-brand-stone/70 transition hover:border-brand-ocean hover:text-brand-ocean"
            :disabled="saving"
            @click="handleUpdate(item)"
          >
            {{ $t('admin.categories.save') }}
          </button>
          <button
            class="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-500 transition hover:border-red-300"
            :disabled="saving"
            @click="handleDelete(item)"
          >
            {{ $t('admin.categories.remove') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
