import type { Pagination } from './api.types'

export interface User {
  id: number
  name: string
  username: string
  email: string
  role: string
  registration_date: string
  expiration_date: string
  workplace: string
  is_active: boolean
  photo?: string
}
export interface CreateUserPayload {
  name: string
  username: string
  email: string
  password: string
  password_confirmation: string
  role: string
  workplace?: string
  registration_date?: string
  expiration_date?: string
  is_active: boolean
  avatar?: File | null
  avatar_preview?: string
}


// export interface UpdateUserPayload {
//   name?: string
//   email?: string
//   password?: string
//   role?: string
//   photo?: File | null
// }

export interface UserFilter {
  roleId?: number
  workPlaceId?: number
  isActive?: boolean
  search?: string
}
export interface UserQueryParams extends UserFilter, Pick<Pagination, 'page' | 'perPage'> {}
