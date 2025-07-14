import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { cleanFilter } from '@/utils/filter'
import { defineStore } from 'pinia'

import type {
    ApiResponse,
    CreateUserPayload,
    Pagination,
    User,
    UserFilter,
    UserQueryParams,
} from '@/types'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref(false)

  const filter = reactive<UserFilter>({
    roleId: undefined,
    workPlaceId: undefined,
    isActive: undefined,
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

  const fetchUsers = async () => {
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
      users.value = [
        {
          id: 1,
          name: 'Nande Prasetya',
          username: 'nande',
          email: 'nande@example.com',
          role: 'admin',
          registration_date: '2024-01-01',
          expiration_date: '2025-01-01',
          workplace: 'KBN',
          is_active: true,
          photo: 'https://i.pravatar.cc/100?u=nande',
        },
        {
          id: 2,
          name: 'Saa',
          username: 'saa',
          email: 'saa@example.com',
          role: 'user',
          registration_date: '2023-05-20',
          expiration_date: '2024-05-20',
          workplace: 'Curug',
          is_active: false,
          photo: 'https://i.pravatar.cc/100?u=saa',
        },
      ]
    } finally {
      loading.value = false
    }
  }

  const fetchUserById = async (id: number): Promise<User> => {
    const api = useApi()
    const res = await api.get<ApiResponse<User>>(`/users/${id}`)
    return res.data
  }

  const createUser = async (payload: CreateUserPayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.post('/users', { data: payload, isMultipart: true })
      toast.success('Berhasil', 'User berhasil dibuat.')
      await fetchUsers()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa membuat user.')
      throw err
    }
  }

  const updateUser = async (id: number, payload: CreateUserPayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.put(`/users/${id}`, { data: payload, isMultipart: true })
      toast.success('Berhasil', 'User berhasil diperbarui.')
      await fetchUsers()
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
      await fetchUsers()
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
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
  }
})
