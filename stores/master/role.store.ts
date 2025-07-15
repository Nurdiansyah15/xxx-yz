import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { cleanFilter } from '@/utils/filter'
import { defineStore } from 'pinia'

import type { ApiResponse, Pagination } from '@/types'
import type {
    Role,
    RoleFilter,
    RolePayload,
    RoleQueryParams,
} from '@/types/master/role.types'
import { roleMapper } from '@/utils/mappers/role.mappers'

export const useRoleStore = defineStore('role', () => {
  const roles = ref<Role[]>([])
  const loading = ref(false)

  const filter = reactive<RoleFilter>({
    search: '',
    is_role_active: undefined,
  })

  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  })

  const endpoint = '/api/v1/master/roles'

  const getRoles = async () => {
    const api = useApi()
    const toast = useToast()
    loading.value = true

    try {
      const params: RoleQueryParams = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      }

      const res = await api.get<ApiResponse<any>>(endpoint, params)
      roles.value = res.data.map(roleMapper)
      Object.assign(pagination, res.meta)
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa mengambil data role.')
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  const fetchRoleById = async (id: number): Promise<Role> => {
    const api = useApi()
    const res = await api.get<ApiResponse<any>>(`${endpoint}/${id}`)
    return roleMapper(res.data)
  }

  const createRole = async (payload: RolePayload): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.post(endpoint, { data: payload })
      toast.success('Berhasil', 'Role berhasil dibuat.')
      await getRoles()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa membuat role.')
      throw err
    }
  }

  const updateRole = async (
    id: number,
    payload: RolePayload
  ): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.put(`${endpoint}/${id}`, { data: payload })
      toast.success('Berhasil', 'Role berhasil diperbarui.')
      await getRoles()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa memperbarui role.')
      throw err
    }
  }

  const deleteRole = async (id: number): Promise<void> => {
    const api = useApi()
    const toast = useToast()
    try {
      await api.del(`${endpoint}/${id}`)
      toast.success('Berhasil', 'Role berhasil dihapus.')
      await getRoles()
    } catch (err) {
      toast.error('Gagal', 'Tidak bisa menghapus role.')
      throw err
    }
  }

  return {
    roles,
    loading,
    filter,
    pagination,
    getRoles,
    fetchRoleById,
    createRole,
    updateRole,
    deleteRole,
  }
})
