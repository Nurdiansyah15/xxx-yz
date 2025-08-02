import type { ApiResponse, ExchangeRate, ExchangeRateFilter, ExchangeRatePayload, Pagination, RawExchangeRate } from '@/types'
import { exchangeRateMapper, toRawPayloadRate } from '~/utils/mappers/exchange-rate-mappers'

export const useExchangeRateStore = defineStore('exchange-rate', () => {
  const api = useApi()
  const toast = useToast()

  const exchangeRates = ref<ExchangeRate[]>([])
  const loading = ref(false)

  const filter = reactive<ExchangeRateFilter>({
    search: '',
  })
  const endpoint = 'api/v1/master/exchange-rates'

  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  })

  const fetchExchangeRates = async () => {
    loading.value = true
    try {
      const params: Record<string, unknown> = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      }

      const res = await api.get<ApiResponse<RawExchangeRate[]>>(
        endpoint,
        params,
      )

      exchangeRates.value = res.data.map(exchangeRateMapper)
      Object.assign(pagination, res.meta)
    }
    catch (err) {
      // exchangeRates.value = dummyExchangeRates
      toast.error('Gagal', 'Gagal memuat data exchange rate')
      console.error(err)
    }
    finally {
      loading.value = false
    }
  }

  const createExchangeRate = async (payload: ExchangeRatePayload) => {
    try {
      await api.post(endpoint, { data: toRawPayloadRate(payload) })
      toast.success('Berhasil', 'Exchange rate berhasil ditambahkan')
      await fetchExchangeRates()
    }
    catch (err) {
      toast.error('Gagal', 'Tidak bisa membuat exchange rate')
      throw err
    }
  }

  const fetchExchangeRateById = async (id: number): Promise<ExchangeRate> => {
    try {
      const result = await api.get<ApiResponse<RawExchangeRate>>(`${endpoint}/${id}`)
      return exchangeRateMapper(result.data)
    }
    catch (err) {
      console.error('Gagal mengambil detail exchange rate:', err)
      throw err
    }
  }

  const updateExchangeRate = async (
    id: number,
    payload: ExchangeRatePayload,
  ) => {
    try {
      await api.put(`${endpoint}/${id}`, { data: toRawPayloadRate(payload) })
      toast.success('Berhasil', 'Exchange rate berhasil diperbarui')
      await fetchExchangeRates()
    }
    catch (err) {
      toast.error('Gagal', 'Tidak bisa memperbarui exchange rate')
      throw err
    }
  }

  const deleteExchangeRate = async (id: number) => {
    try {
      await api.del(`/${endpoint}/${id}`)
      toast.success('Berhasil', 'Exchange rate berhasil dihapus')
      await fetchExchangeRates()
    }
    catch (err) {
      toast.error('Gagal', 'Tidak bisa menghapus exchange rate')
      throw err
    }
  }

  return {
    exchangeRates,
    loading,
    filter,
    pagination,
    fetchExchangeRates,
    createExchangeRate,
    fetchExchangeRateById,
    updateExchangeRate,
    deleteExchangeRate,
  }
})
