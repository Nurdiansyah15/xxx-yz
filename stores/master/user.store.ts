import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { cleanFilter } from '@/utils/filter'
import { defineStore } from 'pinia'

import type {
  ApiResponse,
  Pagination,
  User,
  UserFilter,
  UserPayload,
  UserQueryParams,
} from '@/types'
import { userMapper } from '~/utils/mappers/user.mappers'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref(false)

  const filter = reactive<UserFilter>({
    role_id: undefined,
    workplace_id: undefined,
    status: undefined,
    search: '',
  })

  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  })
 const  endpoint = '/api/v1/master/users'
  const getUsers = async () => {
    const api = useApi()
    const toast = useToast()
    loading.value = true

    try {
      const params: UserQueryParams = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      }

      const res = await api.get<ApiResponse<any>>(endpoint, params)
      users.value = res.data.map(userMapper)
      Object.assign(pagination, res.meta)
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa mengambil data user.')
      console.log("err", err)

      // Fallback dummy (hapus kalau sudah pakai API)
      // users.value = dummyUsers
    } finally {
      loading.value = false
    }
  }

  const fetchUserById = async (id: number): Promise<User> => {
  const api = useApi()
  const res = await api.get<ApiResponse<any>>(`${endpoint}/${id}`)
  return userMapper(res.data)
}

  const createUser = async (payload: UserPayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.post(endpoint, { data: payload, isMultipart: true })
      toast.success('Berhasil', 'User berhasil dibuat.')
      await getUsers()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa membuat user.')
      throw err
    }
  }

  const updateUser = async (id: number, payload: UserPayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.put(`${endpoint}/${id}`, { data: payload, isMultipart: true })
      toast.success('Berhasil', 'User berhasil diperbarui.')
      await getUsers()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa memperbarui user.')
      throw err
    }
  }

  const deleteUser = async (id: number): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.del(`${endpoint}/${id}`)
      toast.success('Berhasil', 'User berhasil dihapus.')
      await getUsers()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa menghapus user.')
      throw err
    }
  }

  return {
    users,
    loading,
    filter,
    pagination,
    getUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
  }
})

