import type { ApiResponse, NewAPIResponse } from '~/types'
import type { PurchaseOrderParams, PurchaseOrderAll, PurchaseOrderDetail, PurchaseOrderPayload, PurchaseOrderWidget } from '~/types/purchase/purchase-order.types'

export const usePurchaseOrderStore = defineStore('purchase-order', () => {
  const api = useApi()
  const toast = useToast()
  const endpoint = '/api/v1/purchase/purchase-orders'
  const loading = ref(false)
  const purchaseOrderAll = ref<NewAPIResponse<PurchaseOrderAll>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  })
  const payload = ref<PurchaseOrderPayload>({
    currency_id: null,
    is_purchase_order_use_vat: false,
    payment_term_id: null,
    pph_id: null,
    purchase_order_date: null,
    purchase_order_delivery_date: null,
    purchase_order_exchange_rate: 0,
    purchase_order_remarks: null,
    shipping_id: null,
    status_id: null,
    supplier_id: null,
    type_id: null,
    vat_id: null,
    work_place_id: null,
    purchase_order_details: [],
  })
  const params = ref<PurchaseOrderParams>({
    work_place_id: null,
    req_date_to: null,
    req_date_from: null,
    search: null,
    req_no: null,
    current_page: 1,
    req_to: null,
    staff_id: null,
    status_id: null,
    per_page: 10,
  })
  const widget = ref<PurchaseOrderWidget>({
    total_request: 0,
    total_in_progress: 0,
    total_approved: 0,
    total_on_hold: 0,
    total_cancelled: 0,
    total_price_request: 0,
    total_price_in_progress: 0,
    total_price_approved: 0,
    total_price_on_hold: 0,
    total_price_cancelled: 0,
  })

  const getAll = async () => {
    loading.value = true
    await api.get<NewAPIResponse<PurchaseOrderAll>>(endpoint, cleanFilter(params.value))
      .then(res => purchaseOrderAll.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const getAllDetails = async () => {
    loading.value = true
    await api.get<NewAPIResponse<PurchaseOrderAll>>(endpoint, cleanFilter(params.value))
      .then(res => purchaseOrderAll.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const getWidget = async () => {
    loading.value = true
    await api.get<{ data: PurchaseOrderWidget }>(`${endpoint}/widgets`, cleanFilter(params.value))
      .then(res => widget.value = res.data)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const getById = async (id: number | string) => {
    loading.value = true
    await api.get<{ data: PurchaseOrderDetail }>(`${endpoint}/${id}`)
      .then((_res) => {
        // payload.value = {
        //   req_date: res.data.req_date,
        //   req_remarks: res.data.req_remarks,
        //   req_to: res.data.req_to,
        //   staff_id: res.data.staff_id,
        //   work_place_id: res.data.work_place_id,
        //   req_due_date: res.data.req_due_date,
        //   req_no: res.data.req_no,
        //   status_id: res.data.status_id,
        //   source_type_id: res.data.request_details[0].source_type_id,
        //   req_customer_po_no: res.data.req_customer_po_number,
        //   request_details: res.data.request_details.map((d) => {
        //     return {
        //       key: randomString(),
        //       req_detail_id: d.req_detail_id,
        //       item_id: d.item_id,
        //       req_detail_note: d.req_detail_note,
        //       req_detail_qty: d.req_detail_qty,
        //       req_detail_qty_reff: d.req_detail_qty_reff,
        //       sales_order_id: d.sales_order_id,
        //       so_detail_id: d.so_detail_id,
        //       source_type_id: d.source_type_id,
        //       unit_id: d.unit_id,
        //       material_name: d?.item?.item_name,
        //       material_code: d?.item?.item_code,
        //       material_unit: d?.unit?.common_code_name,
        //       customer_po_no: res.data.req_customer_po_number,
        //     }
        //   }),
        // }
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const save = async () => {
    loading.value = true
    await api.post<ApiResponse<null>>(endpoint, { data: mapPayload() })
      .then((res) => {
        toast.success('Success', res?.message || 'Purchase order created successfully')
        navigateTo('/purchases/order')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const update = async (id: number | string) => {
    loading.value = true
    await api.post<ApiResponse<null>>(`${endpoint}/${id}`, { data: mapPayload() })
      .then((res) => {
        toast.success('Success', res?.message || 'Purchase order updated successfully')
        navigateTo('/purchases/order')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const clear = async () => {
    params.value = {
      work_place_id: null,
      req_date_to: null,
      req_date_from: null,
      search: null,
      req_no: null,
      current_page: 1,
      per_page: 10,
      req_to: null,
      staff_id: null,
      status_id: null,
    }

    await getAll()
  }

  const mapPayload = () => {
    payload.value.purchase_order_date = formatDate(payload.value.purchase_order_date)
    payload.value.purchase_order_delivery_date = formatDate(payload.value.purchase_order_delivery_date)

    return payload.value
  }

  return {
    loading,
    payload,
    save,
    getAll,
    update,
    getById,
    getAllDetails,
    clear,
    purchaseOrderAll,
    params,
    getWidget,
    widget,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePurchaseOrderStore, import.meta.hot))
}
