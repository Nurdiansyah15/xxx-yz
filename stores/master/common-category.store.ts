import { useApi } from '@/composables/useApi'
import { commonCategoryMapper } from '@/utils/mappers/common-category.mappers'
import { defineStore } from 'pinia'
import type { ApiResponse } from '~/types'
import type { CommonCategory } from '~/types/master/common-category.types'

export const useCommonCategoryStore = defineStore('commonCategory', () => {
  const api = useApi()
  const categories = ref<CommonCategory[]>([])
  const selectedCategory = ref<CommonCategory | null>(null)
  const loading = ref(false)

  const getCommonCategories = async (params?: Record<string, unknown>) => {
    loading.value = true
    try {
      const res = await api.get<ApiResponse<CommonCategory[]>>('/api/v1/master/common-categories', params)
      categories.value = res.data.map(commonCategoryMapper)

      // Set default selectedCategory jika belum ada
      if (!selectedCategory.value && categories.value.length > 0) {
        selectedCategory.value = categories.value[0]
      }
    }
    catch (error) {
      console.error('Failed to fetch common categories:', error)
    }
    finally {
      loading.value = false
    }
  }

  const setSelectedCategory = (category: CommonCategory) => {
    selectedCategory.value = category
  }

  return {
    categories,
    loading,
    selectedCategory,
    getCommonCategories,
    setSelectedCategory,
  }
}, {
  persist: {
    storage: piniaPluginPersistedstate.sessionStorage(),
  },
})
