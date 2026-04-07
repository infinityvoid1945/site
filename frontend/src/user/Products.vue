<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { createUserProduct, fetchUserProducts, updateUserProduct } from '@/api/user'
import { fetchPublicCategories } from '@/api/public'
import type { Category, Product } from '@/types/models'
import { useI18n } from 'vue-i18n'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const loading = ref(true)
const saving = ref(false)
const message = ref('')
const { t } = useI18n()

const newProduct = reactive({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  categoryId: '',
  cover: null as File | null,
})

const loadData = async () => {
  loading.value = true
  try {
    const [productList, categoryList] = await Promise.all([fetchUserProducts(), fetchPublicCategories()])
    products.value = productList
    categories.value = categoryList
  } finally {
    loading.value = false
  }
}

const handleCreate = async () => {
  if (!newProduct.name.trim() || !newProduct.description.trim()) return
  saving.value = true
  message.value = ''
  try {
    const payload = new FormData()
    payload.append('name', newProduct.name)
    payload.append('description', newProduct.description)
    payload.append('price', String(newProduct.price))
    payload.append('stock', String(newProduct.stock))
    if (newProduct.categoryId) payload.append('categoryId', newProduct.categoryId)
    if (newProduct.cover) payload.append('cover', newProduct.cover)
    const created = await createUserProduct(payload)
    products.value = [created, ...products.value]
    newProduct.name = ''
    newProduct.description = ''
    newProduct.price = 0
    newProduct.stock = 0
    newProduct.categoryId = ''
    newProduct.cover = null
    message.value = t('user.products.submitted')
  } finally {
    saving.value = false
  }
}

const handleUpdate = async (item: Product, coverFile?: File | null) => {
  saving.value = true
  message.value = ''
  try {
    const payload = new FormData()
    payload.append('name', item.name)
    payload.append('description', item.description)
    payload.append('price', String(item.price))
    payload.append('stock', String(item.stock))
    if (item.categoryId) payload.append('categoryId', String(item.categoryId))
    if (item.isActive !== undefined) payload.append('isActive', String(item.isActive))
    if (coverFile) payload.append('cover', coverFile)
    const updated = await updateUserProduct(item.id, payload)
    products.value = products.value.map((product) => (product.id === updated.id ? updated : product))
    message.value = updated.status === 'pending' ? t('user.products.submitted') : t('user.products.updated')
  } finally {
    saving.value = false
  }
}

const handleCoverChange = (event: Event, item?: Product) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  if (item) {
    handleUpdate(item, file)
  } else {
    newProduct.cover = file
  }
}

onMounted(loadData)
</script>

<template>
  <div>
    <div>
      <h2 class="title-display text-3xl text-brand-stone">{{ $t('user.products.title') }}</h2>
      <p class="mt-1 text-sm text-brand-stone/62">{{ $t('user.products.desc') }}</p>
    </div>

    <div class="eco-panel mt-6 p-5">
      <div class="text-sm font-semibold text-brand-stone">{{ $t('user.products.newTitle') }}</div>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <input
          v-model="newProduct.name"
          :placeholder="$t('user.products.name')"
          class="eco-input text-sm"
        />
        <input
          v-model="newProduct.description"
          :placeholder="$t('user.products.descLabel')"
          class="eco-input text-sm"
        />
        <input
          v-model.number="newProduct.price"
          type="number"
          :placeholder="$t('user.products.price')"
          class="eco-input text-sm"
        />
        <input
          v-model.number="newProduct.stock"
          type="number"
          :placeholder="$t('user.products.stock')"
          class="eco-input text-sm"
        />
        <select v-model="newProduct.categoryId" class="eco-select text-sm">
          <option value="">{{ $t('user.products.category') }}</option>
          <option v-for="item in categories" :key="item.id" :value="item.id">
            {{ item.name }}
          </option>
        </select>
        <input type="file" class="text-sm" @change="handleCoverChange" />
      </div>
      <button
        class="eco-btn-primary eco-focus-ring mt-4 px-5 py-2 text-sm disabled:opacity-60"
        :disabled="saving"
        @click="handleCreate"
      >
        {{ $t('user.products.submit') }}
      </button>
    </div>

    <div v-if="message" class="mt-4 text-sm text-brand-ocean">{{ message }}</div>

    <div v-if="loading" class="mt-6 text-sm text-brand-stone/60">{{ $t('common.loading') }}</div>
    <div v-else-if="products.length === 0" class="eco-empty mt-6 p-6 text-sm">
      {{ $t('user.products.empty') }}
    </div>
    <div v-else class="mt-6 space-y-4">
      <div v-for="item in products" :key="item.id" class="eco-panel p-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="text-sm font-semibold text-brand-stone">{{ item.name }}</div>
          <span class="rounded-full bg-brand-mist/70 px-3 py-1 text-xs font-semibold text-brand-deep">
            {{
              item.status === 'pending'
                ? $t('status.product.pending')
                : item.status === 'approved'
                  ? $t('status.product.approved')
                  : $t('status.product.rejected')
            }}
          </span>
        </div>
        <div v-if="item.status === 'rejected' && item.rejectReason" class="mt-2 text-xs text-red-500">
          {{ $t('user.products.rejectReason') }}：{{ item.rejectReason }}
        </div>
        <div class="mt-4 grid gap-4 md:grid-cols-2">
          <input v-model="item.name" class="eco-input text-sm" />
          <input v-model="item.description" class="eco-input text-sm" />
          <input v-model.number="item.price" type="number" class="eco-input text-sm" />
          <input v-model.number="item.stock" type="number" class="eco-input text-sm" />
          <select v-model="item.categoryId" class="eco-select text-sm">
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
          <label class="flex items-center gap-2 text-sm text-brand-stone/70">
            <input v-model="item.isActive" type="checkbox" />
            <span>{{ $t('admin.products.active') }}</span>
          </label>
          <input type="file" class="text-sm" @change="(event) => handleCoverChange(event, item)" />
        </div>
        <div class="mt-4 flex gap-3">
          <button
            class="eco-btn-secondary eco-focus-ring px-4 py-2 text-xs"
            :disabled="saving"
            @click="handleUpdate(item)"
          >
            {{ $t('user.products.save') }}
          </button>
        </div>
        <div class="mt-3 text-xs text-brand-stone/60">
          {{ $t('user.products.statusNote') }}
        </div>
      </div>
    </div>
  </div>
</template>
