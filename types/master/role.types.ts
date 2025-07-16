export interface Role {
  role_id: number
  role_name: string
  role_level: number
  is_role_admin: boolean
  is_role_active: boolean
}

export interface RolePayload extends Record<string, unknown> {
  role_name: string
  role_level: number
  is_role_admin: boolean
  is_role_active: boolean
}

export interface RoleFilter {
  search?: string
  is_role_active?: boolean
}

export interface RoleQueryParams extends Record<string, unknown> {
  search?: string
  is_role_active?: boolean
  page: number
  perPage: number
}

export interface RawRole {
  role_id: number
  role_name: string
  role_level: number
  is_role_admin: boolean
  is_role_active: boolean
}
