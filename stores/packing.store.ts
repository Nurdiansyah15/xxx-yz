import type { Product } from '~/types/master/product.types'

export const usePackingStore = defineStore('packing', () => {
  const selectedProducts = reactive<Product[]>([])

  return {
    selectedProducts,
  }
})
