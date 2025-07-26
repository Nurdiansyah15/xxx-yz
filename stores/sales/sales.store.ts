import type { Payload } from '~/types/sales/sales.types'
import { useProductStore } from '../master/product.store'
import type { ApiResponse } from '~/types'

export const useSalesStore = defineStore('sales', () => {
  const productStore = useProductStore()
  const endpoint = '/api/v1/order/sales-orders'
  const loading = ref(false)
  const toast = useToast()
  const api = useApi()
  const payload = ref<Payload>({
    brand_id: null,
    buyer_id: null,
    currency_consumption_id: null,
    currency_id: null,
    order_type_id: null,
    quo_id: null,
    sales_order_attachment: null,
    sales_order_customer_po_number: null,
    sales_order_date: null,
    sales_order_delivery_date: null,
    sales_order_exchange_rate: 0,
    sales_order_remarks: null,
    sales_order_ship_to: null,
    status_id: null,
    vat_id: null,
    work_place_id: null,
    sales_order_details: [],
  })

  const save = async () => {
    loading.value = true
    await api.post<ApiResponse<null>>(endpoint, { data: payload.value })
      .then((res) => {
        toast.success('Success', res?.message || 'Sales Order created successfully')
        navigateTo('/sales-orders')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  return {
    endpoint,
    loading,
    toast,
    api,
    productStore,
    payload,
    save,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSalesStore, import.meta.hot))
}
