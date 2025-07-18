import { companyBankMapper, companyMapper, companyRevert } from '~/utils/mappers/company.mappers.ts'
import type { Company, CompanyBank, RawCompany, RawCompanyBank } from '~/types/master/company.types'
import type { ApiResponse } from '~/types'

export const useCompanyStore = defineStore('company', () => {
  const endpoint = '/api/v1/master/company'
  const company = ref<Company>({
    id: 0,
    name: '',
    address: null,
    city: null,
    phone: '',
    phone2: '',
    email: null,
    npwp: null,
    website: null,
    president: null,
    presidentMail: null,
    logo: null,
    isActive: false,
    ceisaNIB: null,
    ceisaUsername: null,
    ceisaPassword: null,
    ceisaAPIKey: null,
    ceisaPrefix: null,
    createdAt: '',
    updatedAt: '',
  })
  const companyBanks = ref<CompanyBank[]>([])
  const toast = useToast()
  const api = useApi()
  const loading = ref(false)

  const getCompany = async (): Promise<void> => {
    loading.value = true

    await api.get<ApiResponse<RawCompany>>(endpoint)
      .then(res => company.value = companyMapper(res.data))
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => (loading.value = false))
  }

  const getCompanyBank = async (): Promise<void> => {
    loading.value = true

    await api.get<ApiResponse<RawCompanyBank[]>>(endpoint + '/banks')
      .then(res => companyBanks.value = companyBankMapper(res.data))
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => (loading.value = false))
  }

  const updateCompany = async (): Promise<void> => {
    // loading.value = true
    const payload = companyRevert(company.value)

    console.log('payload', payload)

    await api.put<ApiResponse<RawCompany>, RawCompany>(endpoint, { data: payload })
      .then(res => company.value = companyMapper(res.data))
      .catch(err => toast.error('Error', err?.message || err?.response?.data?.message || 'Something went wrong'))
      .finally(() => (loading.value = false))
  }

  return {
    company,
    loading,
    companyBanks,
    getCompany,
    updateCompany,
    getCompanyBank,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useCompanyStore, import.meta.hot))
}
