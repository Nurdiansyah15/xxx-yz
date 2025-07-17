<template>
  <div class="bg-gray-100 dark:bg-gray-700 rounded overflow-hidden border-b dark:!border-zinc-500 shadow-sm mb-2 mt-3">
    <!-- 🔵 Progress Bar -->
    <v-progress-linear
      v-if="loading"
      indeterminate
      color="primary"
      height="2"
      class="rounded-t"
    />

    <div class="grid grid-cols-8">
      <template
        v-for="(category, i) in categories"
        :key="category.id"
      >
        <button
          :class="[
            'border-b py-2 px-4 w-full text-center transition-all duration-150',
            category.id === selectedCategory?.id
              ? 'bg-primary hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold dark:!text-zinc-200 text-sm'
              : 'hover:bg-gray-200 text-zinc-700 dark:text-zinc-200 dark:hover:bg-gray-600',
          ]"
          @click="selectCategory(category)"
        >
          {{ category.name }}
        </button>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useCommonCategoryStore } from '~/stores/master/common-category.store'

const commonCategoryStore = useCommonCategoryStore()
const { categories, selectedCategory, loading } = storeToRefs(commonCategoryStore)
const { getCommonCategories, setSelectedCategory } = commonCategoryStore

const selectCategory = (category: typeof selectedCategory.value) => {
  setSelectedCategory(category!)
}

onMounted(() => {
  getCommonCategories({
    page: 1,
    limit: 100,
  })
})
</script>
