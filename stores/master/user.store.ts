import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { cleanFilter } from '@/utils/filter'
import { defineStore } from 'pinia'

import {
    dummyUsers,
    type ApiResponse,
    type Pagination,
    type User,
    type UserFilter,
    type UserPayload,
    type UserQueryParams,
} from '@/types'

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

      const res = await api.get<ApiResponse<User[]>>('/users', params)

      users.value = res.data
      Object.assign(pagination, res.meta)
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa mengambil data user.')
      console.error(err)

      // Fallback dummy (hapus kalau sudah pakai API)
      users.value = dummyUsers
    } finally {
      loading.value = false
    }
  }

  const fetchUserById = async (id: number): Promise<User> => {
    const api = useApi()
    const res = await api.get<ApiResponse<User>>(`/users/${id}`)
    return res.data
  }

  const createUser = async (payload: UserPayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.post('/users', { data: payload, isMultipart: true })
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
      await api.put(`/users/${id}`, { data: payload, isMultipart: true })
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
      await api.del(`/users/${id}`)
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

