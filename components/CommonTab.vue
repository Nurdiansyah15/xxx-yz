<template>
  <y-card
    title="Common Category"
    class="mb-2 mt-4"
  >
    <template #content>
      <div
        class="bg-gray-100 dark:bg-gray-700 rounded overflow-hidden border-b dark:!border-zinc-500 shadow-sm mb-2 mt-3"
      >
        <!-- 🔵 Progress Bar -->
        <v-progress-linear
          v-if="loading"
          indeterminate
          color="primary"
          height="2"
          class="rounded-t"
        />

        <!-- 🔘 Category Tabs -->
        <div class="overflow-x-auto custom-scrollbar">
          <div class="flex min-w-max gap-2 px-2 sm:px-4">
            <button
              v-for="(category, i) in categories"
              :key="category.id"
              class="px-4 py-2 text-sm text-center whitespace-nowrap rounded transition-all duration-200 ease-in-out transform hover:scale-[1.03]"
              :class="
                category.id === selectedCategory?.id
                  ? 'bg-primary text-white dark:bg-blue-500 font-semibold dark:!text-zinc-200'
                  : 'bg-transparent hover:bg-gray-200 dark:hover:bg-gray-600 text-zinc-700 dark:text-zinc-200'
              "
              @click="selectCategory(category)"
            >
              {{ category.name }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </y-card>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useCommonCategoryStore } from '~/stores/master/common-category.store'

const commonCategoryStore = useCommonCategoryStore()
const { categories, selectedCategory, loading }
  = storeToRefs(commonCategoryStore)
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

<style scoped>
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #60a5fa transparent;
}
.custom-scrollbar::-webkit-scrollbar {
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #60a5fa;
  border-radius: 9999px;
}
@media (prefers-color-scheme: dark) {
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: #3b82f6;
  }
}
</style>
