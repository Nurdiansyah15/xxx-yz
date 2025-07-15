import type { Pagination } from "../api.types"

export interface Role {
  role_id: number
  role_name: string
  role_level: number
  is_role_admin: boolean
  is_role_active: boolean
}

export interface RolePayload {
  role_name: string
  role_level: number
  is_role_admin: boolean
  is_role_active: boolean
}

export interface RoleFilter {
  search?: string
  is_role_active?: boolean
}

export interface RoleQueryParams extends RoleFilter, Pick<Pagination, 'page' | 'perPage'> {}
