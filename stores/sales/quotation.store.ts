import type { ApiResponse } from '~/types'
import type { Params, Payload, PayloadDetail, Quotation, QuotationDetail, Quotations } from '~/types/sales/quotation.types'
import { useProductStore } from '../master/product.store'

export const useQuotationStore = defineStore('quotations', () => {
  const productStore = useProductStore()
  const endpoint = '/api/v1/order/quotations'
  const loading = ref(false)
  const toast = useToast()
  const api = useApi()
  const quotations = ref<Quotations>({
    status: 'success',
    status_code: 200,
    message: 'success',
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  })
  const payload = ref<Payload>({
    quo_no: null,
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    quo_buyer_style: null,
    quo_date: null,
    quo_expired: null,
    quo_markup_percent: 0,
    quo_rate: null,
    quo_remarks: null,
    quotation_details: [],
    vat_id: null,
    quo_use_vat: false,
  })
  const params = ref<Params>({
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    limit: 10,
    page: 1,
    start_date: null,
    end_date: null,
    expired_from: null,
    expired_to: null,
    quo_no: null,
    search: null,
    sort_by: null,
    sort_type: null,
    vat_id: null,
  })

  const getAll = async () => {
    loading.value = true
    await api.get<Quotations>(endpoint, params.value)
      .then(res => quotations.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const getById = async (id: number) => {
    loading.value = true
    await api.get<ApiResponse<Quotation>>(`${endpoint}/${id}`)
      .then((res) => {
        const details = res.data?.quotation_details?.map(async (d: QuotationDetail) => {
          const product = await productStore.getProductByIdData(d.product_id)

          return {
            key: randomString(),
            product_code: product.data.product_code || '',
            product_name: product.data.product_name || '',
            product_unit: product.data?.product_unit?.common_code_name,
            product_plastic_type: product.data?.product_plastic_type?.common_code_name,
            product_seal_tape: product.data.product_seal_tape || false,
            product_id: id,
            quo_detail_id: d.quo_detail_id,
            quo_detail_additional_price: d.quo_detail_additional_price,
            quo_detail_buyer_style: d.quo_detail_buyer_style,
            quo_detail_discount_amount: d.quo_detail_discount_amount,
            quo_detail_discount_percent: d.quo_detail_discount_percent,
            quo_detail_flap: d.quo_detail_flap,
            quo_detail_gusset: d.quo_detail_gusset,
            quo_detail_length: d.quo_detail_length,
            quo_detail_margin_percent: d.quo_detail_margin_percent,
            quo_detail_price: d.quo_detail_price,
            quo_detail_price_basic: d.quo_detail_price_basic,
            quo_detail_price_modal: d?.quo_detail_price_modal || 0,
            quo_detail_price_unit: d?.quo_detail_price_unit || d.quo_detail_price_basic,
            quo_detail_price_print: d.quo_detail_price_print,
            quo_detail_price_tape: d.quo_detail_price_tape,
            quo_detail_print: d.quo_detail_print,
            quo_detail_qty: d.quo_detail_qty,
            quo_detail_remark: d.quo_detail_remark,
            quo_detail_sort: d.quo_detail_sort,
            quo_detail_thick: d.quo_detail_thick,
            quo_detail_under_gusset: d.quo_detail_under_gusset,
            quo_detail_width: d.quo_detail_width,
          }
        })

        payload.value = {
          brand_id: res.data.brand_id,
          buyer_id: res.data.buyer_id,
          currency_id: res.data.currency_id,
          quo_buyer_style: res.data.quo_buyer_style,
          quo_date: res.data.quo_date,
          quo_expired: res.data.quo_expired,
          quo_markup_percent: res.data.quo_markup_percent,
          quo_rate: res.data.quo_rate,
          quo_remarks: res.data.quo_remarks,
          quotation_details: details,
          vat_id: res.data.vat_id,
        }
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const save = async () => {
    loading.value = true
    formatPayload()
    await api.post<ApiResponse<null>>(endpoint, { data: payload.value })
      .then((res) => {
        toast.success('Success', res?.message || 'Quotation created successfully')
        navigateTo('/quotations')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const update = async (id: number) => {
    loading.value = true
    formatPayload()
    await api.put<ApiResponse<null>>(`${endpoint}/${id}`, { data: payload.value })
      .then((res) => {
        toast.success('Success', res?.message || 'Quotation updated successfully')
        navigateTo('/sales/quotations')
      })
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const clear = async () => {
    loading.value = true
    params.value = {
      brand_id: null,
      buyer_id: null,
      currency_id: null,
      limit: 10,
      page: 1,
      start_date: null,
      end_date: null,
      expired_from: null,
      expired_to: null,
      quo_no: null,
      search: null,
      sort_by: null,
      sort_type: null,
      vat_id: null,
    }
    await api.get<Quotations>(endpoint)
      .then(res => quotations.value = res)
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => loading.value = false)
  }

  const formatPayload = () => {
    payload.value.quo_buyer_style = payload.value.quotation_details[0].quo_detail_buyer_style
    payload.value.quo_date = formatDate(payload.value.quo_date)
    payload.value.quo_expired = formatDate(payload.value.quo_expired)

    // delete object key in payload.value.quotation_details
    payload.value.quotation_details = payload.value.quotation_details.map((d: PayloadDetail) => {
      const { key, product_code, product_name, product_plastic_type, product_seal_tape, product_unit, ...rest } = d
      return rest
    })
  }

  const countConKG = (p: PayloadDetail) => {
    const A = Number(p.quo_detail_thick) * Number(p.quo_detail_width) * Number(p.product_plastic_type_price)
    const B = Number(p.quo_detail_length) * Number(p.quo_detail_flap) * Number(p.quo_detail_under_gusset)
    const C = Number(p.product_sheet_double ? 2 : 1)
    const res = (A * B) * C / 10_000

    if (res < 0) {
      return 0
    }

    return Number(res?.toFixed(2))
  }

  const countPriceModal = (p: PayloadDetail) => {
    const D = countConKG(p)
    const E = D * Number(p.quo_detail_price_basic)
    const F = Number(p.quo_detail_width) * Number(p.quo_detail_price_tape)
    const G = Number(p.quo_detail_print) * Number(p.quo_detail_price_print)
    const H = Number(p.quo_detail_additional_price)
    const res = E + F + G + H

    if (res < 0) {
      return 0
    }

    return Number(res?.toFixed(2))
  }

  const countSubtotal = (p: PayloadDetail) => {
    const margin = Number(p.quo_detail_margin_percent) / 100
    const discount = Number(p.quo_detail_discount_amount)
    const unitPrice = Number(p.quo_detail_price)
    // const result = Number(countPriceModal(p) + unitPrice * (1 + margin) * (1 - discount))

    const result = Number(countPriceModal(p) + unitPrice * (1 + margin) - discount)

    // console.log('countSubtotal', {
    //   margin,
    //   discount,
    //   unitPrice,
    //   result,
    // })

    if (result < 0) {
      return 0
    }

    return Number(result?.toFixed(2))
  }

  const countTotalPrice = (p: PayloadDetail) => {
    const subtotal = countSubtotal(p)
    const qty = Number(p.quo_detail_qty)
    const res = Number(subtotal) * Number(qty)

    if (res < 0) {
      return 0
    }

    return Number(res?.toFixed(2))
  }

  return {
    endpoint,
    loading,
    toast,
    api,
    quotations,
    payload,
    getAll,
    getById,
    save,
    update,
    params,
    clear,
    countConKG,
    countPriceModal,
    countSubtotal,
    countTotalPrice,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useQuotationStore, import.meta.hot))
}
