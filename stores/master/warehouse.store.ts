import type { ApiResponse } from '~/types'
import type { WarehouseParams, WarehousePayload, Warehouses } from '~/types/master/warehouse.type'

export const useWarehouseStore = defineStore('warehouse', () => {
  const endpoint = '/api/v1/master/warehouses'
  const loading = ref(false)
  const toast = useToast()
  const api = useApi()
  const warehouses = ref<Warehouses>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  })
  const payload = ref<WarehousePayload>({
    is_warehouse_active: false,
    is_warehouse_exim_report: false,
    warehouse_name: '',
    work_place_id: 0,
  })
  const params = ref<WarehouseParams>({
    is_warehouse_active: null,
    is_warehouse_exim_report: null,
    search: null,
    work_place_id: null,
    current_page: 1,
    per_page: 10,
  })

  const getAll = async () => {
    loading.value = true
    await api.get<Warehouses>(endpoint, params.value)
      .then(res => warehouses.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const getById = async (id: number) => {
    loading.value = true
    await api.get<ApiResponse<WarehousePayload>>(`${endpoint}/${id}`)
      .then(res => payload.value = res.data)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const clear = async () => {
    loading.value = true
    params.value = {
      is_warehouse_active: null,
      is_warehouse_exim_report: null,
      search: null,
      work_place_id: null,
      current_page: 1,
      per_page: 10,
    }
    await api.get<Warehouses>(endpoint)
      .then(res => warehouses.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const save = async () => {
    loading.value = true
    await api.post<ApiResponse<null>>(endpoint, { data: payload.value })
      .then((res) => {
        toast.success('Success', res?.message || 'Warehouse created successfully')
        navigateTo('/master/warehouses')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const update = async (id: number | string) => {
    loading.value = true
    await api.put<ApiResponse<null>>(`${endpoint}/${id}`, { data: payload.value })
      .then((res) => {
        toast.success('Success', res?.message || 'Warehouse updated successfully')
        navigateTo('/master/warehouses')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const deleteWarehouse = async (id: number | string) => {
    loading.value = true
    await api.del<ApiResponse<null>>(`${endpoint}/${id}`)
      .then(res => toast.success('Success', res?.message || 'Warehouse deleted successfully'))
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  return {
    loading,
    warehouses,
    params,
    payload,
    getAll,
    getById,
    clear,
    save,
    update,
    deleteWarehouse,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useWarehouseStore, import.meta.hot))
}
